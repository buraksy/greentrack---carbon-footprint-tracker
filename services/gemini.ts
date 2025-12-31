
import { GoogleGenAI, Type } from "@google/genai";
import { ChatMessage } from "../types";

// Model ve API versiyonu cache - bir kez bulunan modeli sakla
let cachedModel: string | null = null;
let cachedApiVersion: string = 'v1beta';

// Mevcut modelleri listele
const listAvailableModels = async (apiKey: string): Promise<string[]> => {
  // Farklı API versiyonlarını dene
  const apiVersions = ['v1beta', 'v1'];
  
  for (const version of apiVersions) {
    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/${version}/models?key=${apiKey}`
      );
      
      if (response.ok) {
        const data = await response.json();
        const models = data.models?.map((m: any) => {
          const name = m.name?.replace('models/', '') || m.name;
          return name;
        }).filter((m: string) => m && m.includes('gemini')) || [];
        console.log(`📋 Mevcut modeller (${version}):`, models);
        if (models.length > 0) {
          return models;
        }
      }
    } catch (error) {
      console.log(`API ${version} çalışmıyor, bir sonrakini deniyoruz...`);
      continue;
    }
  }
  
  return [];
};

// Mevcut modelleri test et ve çalışan modeli bul
const getAvailableModel = async (apiKey: string): Promise<string> => {
  // Eğer cache'de varsa direkt kullan
  if (cachedModel) {
    return cachedModel;
  }

  // Önce mevcut modelleri listele
  const availableModels = await listAvailableModels(apiKey);
  
  // Eğer liste alınamazsa, bilinen modelleri dene
  const modelsToTry = availableModels.length > 0 
    ? availableModels.filter(m => m && m.includes('gemini'))
    : [
        'gemini-1.5-flash-latest',
        'gemini-1.5-pro-latest',
        'gemini-1.5-flash',
        'gemini-1.5-pro',
        'gemini-pro',
      ];

  // Farklı API versiyonlarını dene
  const apiVersions = ['v1beta', 'v1'];
  
  for (const version of apiVersions) {
    for (const model of modelsToTry) {
      try {
        const modelName = model.includes('/') ? model.split('/').pop() : model;
        if (!modelName) continue;
        
        const response = await fetch(
          `https://generativelanguage.googleapis.com/${version}/models/${modelName}:generateContent?key=${apiKey}`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              contents: [{ parts: [{ text: 'test' }] }],
            }),
          }
        );

        if (response.ok) {
          console.log(`✅ Model bulundu: ${modelName} (API: ${version})`);
          cachedModel = modelName;
          cachedApiVersion = version;
          return modelName;
        } else {
          const errorData = await response.json().catch(() => ({}));
          console.log(`❌ ${modelName} (${version}) çalışmıyor:`, errorData.error?.message || 'Bilinmeyen hata');
        }
      } catch (error) {
        // Bu model çalışmıyor, bir sonrakini dene
        continue;
      }
    }
  }

  // Hiçbiri çalışmazsa varsayılan olarak gemini-1.5-flash-latest döndür
  console.warn('⚠️ Çalışan model bulunamadı, gemini-1.5-flash-latest kullanılıyor');
  cachedModel = 'gemini-1.5-flash-latest';
  return cachedModel;
};

// Genel Sohbet Robotu (Ecological Advisor)
export const askAdvisor = async (prompt: string, history: ChatMessage[] = []) => {
  // Vite'da environment variable'lar için import.meta.env kullanılmalı
  // Ancak vite.config.ts'de define ile process.env'e de map ediyoruz
  const apiKeyRaw = ((import.meta as any).env?.VITE_GEMINI_API_KEY as string) || 
                    (process.env?.API_KEY as string) || 
                    (process.env?.GEMINI_API_KEY as string);
  
  const apiKey = apiKeyRaw?.trim();
  
  if (!apiKey || apiKey === 'your_gemini_api_key_here' || apiKey === 'undefined' || apiKey.length < 20) {
    console.error("Gemini API Key bulunamadı veya geçersiz. Lütfen .env dosyasına GEMINI_API_KEY ekleyin.");
    console.error("Mevcut API Key:", apiKeyRaw ? `${apiKeyRaw.substring(0, 10)}... (uzunluk: ${apiKeyRaw.length})` : 'undefined');
    return "API anahtarı yapılandırılmamış veya geçersiz. Lütfen .env dosyasını kontrol edin.";
  }

  // Önce çalışan modeli bul
  const model = await getAvailableModel(apiKey);
  
  // Doğrudan REST API kullan (daha güvenilir)
  try {
    const requestBody = {
      contents: [
        ...history.map(msg => ({
          role: msg.role === 'user' ? 'user' : 'model',
          parts: [{ text: msg.text }]
        })),
        {
          role: 'user',
          parts: [{ text: prompt }]
        }
      ],
      systemInstruction: {
        parts: [{ text: "Sen GreenTrack platformunun uzman sürdürülebilirlik danışmanısın. Kullanıcılara karmaşık ekolojik sorularında bilimsel, veriye dayalı ve eyleme geçirilebilir tavsiyeler veriyorsun. Yanıtların profesyonel, detaylı ve çözüm odaklı olmalı. Türkçe dil bilgisi kurallarına (de/da ayrımı, yazım kuralları) mükemmel derecede uymalısın." }
        ]
      }
    };

    const response = await fetch(
      `https://generativelanguage.googleapis.com/${cachedApiVersion}/models/${model}:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestBody),
      }
    );

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(JSON.stringify(errorData));
    }

    const data = await response.json();
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
    
    return text || "Üzgünüm, bu soruya şu an yanıt veremiyorum.";
  } catch (error: any) {
    console.error("Gemini Advisor Error:", error);
    
    let errorData: any = {};
    try {
      if (typeof error.message === 'string') {
        errorData = JSON.parse(error.message);
      } else {
        errorData = error;
      }
    } catch {
      errorData = { error: { code: 500, message: error.message || 'Bilinmeyen hata' } };
    }
    
    const errorCode = errorData?.error?.code || errorData?.code;
    const errorMessage = errorData?.error?.message || errorData?.message || error?.toString() || 'Bilinmeyen hata';
    
    // Rate limiting hatası için özel mesaj
    if (errorCode === 429 || errorMessage.includes('quota') || errorMessage.includes('rate limit')) {
      const retryDelay = errorData?.error?.details?.find((d: any) => d['@type']?.includes('RetryInfo'))?.retryDelay || 'birkaç dakika';
      return `API kullanım limitine ulaşıldı. Lütfen ${retryDelay} sonra tekrar deneyiniz. Ücretsiz plan limitleri hakkında daha fazla bilgi için: https://ai.google.dev/gemini-api/docs/rate-limits`;
    }
    
    // Model bulunamadı hatası - cache'i temizle ve tekrar dene
    if (errorCode === 404 || errorMessage.includes('not found')) {
      cachedModel = null; // Cache'i temizle
      return "Model şu anda kullanılamıyor. Lütfen sayfayı yenileyip tekrar deneyiniz.";
    }
    
    console.error("Error details:", errorMessage);
    return `Bağlantı hatası oluştu. Lütfen bağlantınızı kontrol edip tekrar deneyiniz.`;
  }
};

// Yapılandırılmış ESG Analizi (Profil Sayfası için)
export const analyzeESG = async (prompt: string) => {
  const apiKeyRaw = ((import.meta as any).env?.VITE_GEMINI_API_KEY as string) || 
                    (process.env?.API_KEY as string) || 
                    (process.env?.GEMINI_API_KEY as string);
  
  const apiKey = apiKeyRaw?.trim();
  
  if (!apiKey || apiKey === 'your_gemini_api_key_here' || apiKey === 'undefined' || apiKey.length < 20) {
    console.error("Gemini API Key bulunamadı veya geçersiz. Lütfen .env dosyasına GEMINI_API_KEY ekleyin.");
    return null;
  }

  const ai = new GoogleGenAI({ apiKey: apiKey });

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-1.5-pro',
      contents: prompt,
      config: {
        systemInstruction: `Sen uluslararası düzeyde tanınan bir ESG (Çevresel, Sosyal ve Yönetişim) denetçisi ve strateji uzmanısın. 
        Görevin: Kullanıcı verilerini analiz edip, profesyonel, ciddi, veriye dayalı ve gramer hatasız bir Türkçe rapor sunmaktır. 
        Kurallar: 
        1. Absürt, hayali veya aşırı duygusal ifadelerden kaçın. 
        2. Sektörel terimleri (Sera Gazı Protokolü, Karbon Nötr, Paydaş Katılımı vb.) doğru kullan. 
        3. 'summary' kısmında doğrudan analiz sun, 'Merhaba' gibi selamlamalar kullanma.
        4. Türkçe karakter ve imla kurallarına %100 uy.`,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            riskLevel: { type: Type.STRING, description: "LOW, MEDIUM veya HIGH değerlerinden biri" },
            summary: { type: Type.STRING, description: "Analiz özeti (Profesyonel bir dille en az 2-3 cümle)" },
            findings: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING },
              description: "Verilerden yola çıkarak tespit edilen 3 temel ve gerçekçi bulgu" 
            },
            actions: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING },
              description: "Uygulanabilir ve stratejik 3 somut öneri" 
            }
          },
          required: ["riskLevel", "summary", "findings", "actions"]
        }
      }
    });

    const text = response.text;
    if (!text) return null;
    return JSON.parse(text);
  } catch (error: any) {
    console.error("ESG Analysis Error:", error);
    console.error("Error details:", error?.message || error?.toString());
    return null;
  }
};

export const generateMotivation = async (taskName: string, points: number, impact: number, isCorporate: boolean) => {
  const apiKeyRaw = ((import.meta as any).env?.VITE_GEMINI_API_KEY as string) || 
                    (process.env?.API_KEY as string) || 
                    (process.env?.GEMINI_API_KEY as string);
  
  const apiKey = apiKeyRaw?.trim();
  
  if (!apiKey || apiKey === 'your_gemini_api_key_here' || apiKey === 'undefined' || apiKey.length < 20) {
    return `Tebrikler! :) ${taskName} tamamlandı! 🌿`;
  }

  const ai = new GoogleGenAI({ apiKey: apiKey });
  
  const prompt = `Görevi kutla: "${taskName}". Puan: ${points}, Tasarruf: ${impact}kg.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-1.5-pro',
      contents: prompt,
      config: {
        systemInstruction: "Sürdürülebilirlik adımlarını kutlayan enerjik, nazik ve teşvik edici bir motivasyon koçusun. Türkçe konuş."
      }
    });
    return response.text || "Harika iş! 🌿";
  } catch (error) {
    console.error("Motivation generation error:", error);
    return `Tebrikler! :) ${taskName} tamamlandı! 🌿`;
  }
};
