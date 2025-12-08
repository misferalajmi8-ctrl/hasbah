import { Navigation } from "@/components/navigation";
import { Hero } from "@/components/hero";
import { ProductGallery } from "@/components/product-gallery";
import { FeaturedProduct } from "@/components/featured-product";
import { BrandStory } from "@/components/brand-story";
import { Craftsmanship } from "@/components/craftsmanship";
import { Footer } from "@/components/footer";

import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";
import type { Product } from "../../../shared/schema";

export default function Home() {
  const { toast } = useToast();

  // ==== جلب المنتجات ====
  const { data: products, isLoading } = useQuery<Product[]>({
    queryKey: ["/api/products"],
  });

  // ==== الاشتراك بالنشرة البريدية ====
  const newsletterMutation = useMutation({
    mutationFn: async (email: string) => {
      return apiRequest("POST", "/api/newsletter", { email });
    },
    onSuccess: () => {
      toast({
        title: "تم الاشتراك!",
        description: "ستصلك التحديثات قريباً",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "فشل الاشتراك!",
        description: error.message,
      });
    },
  });

  const handleSubscribe = async (email: string) => {
    await newsletterMutation.mutateAsync(email);
  };

  // ==== حالة حاسبة حِسبة ====
  const [inputs, setInputs] = useState({
    cost: "",
    shipping: "",
    packaging: "",
    marketing: "",
    platformFee: "",
    gatewayFee: "",
    tax: "",
    profit: "",
  });

  const [calcResult, setCalcResult] = useState<null | {
    totalCost: number;
    suggestedPrice: number;
    netProfit: number;
    profitPercent: number;
  }>(null);

  const handleInputChange = (field: keyof typeof inputs, value: string) => {
    setInputs((prev) => ({ ...prev, [field]: value }));
  };

  // ==== عملية الحساب ====
  const handleCalculate = () => {
    const productCost = parseFloat(inputs.cost) || 0;
    const shipping = parseFloat(inputs.shipping) || 0;
    const packaging = parseFloat(inputs.packaging) || 0;
    const marketing = parseFloat(inputs.marketing) || 0;

    const platformFeePercent = (parseFloat(inputs.platformFee) || 0) / 100;
    const gatewayFeePercent = (parseFloat(inputs.gatewayFee) || 0) / 100;
    const taxPercent = (parseFloat(inputs.tax) || 0) / 100;
    const profitTargetPercent = (parseFloat(inputs.profit) || 0) / 100;

    const totalCost = productCost + shipping + packaging + marketing;
    const totalPercent =
      profitTargetPercent + platformFeePercent + gatewayFeePercent + taxPercent;

    if (totalPercent >= 1) {
      toast({
        title: "خطأ في الحساب",
        description: "إجمالي النسب أكبر من 100%",
        variant: "destructive",
      });
      return;
    }

    const suggestedPrice = totalCost / (1 - totalPercent);
    const platformValue = suggestedPrice * platformFeePercent;
    const gatewayValue = suggestedPrice * gatewayFeePercent;
    const taxValue = suggestedPrice * taxPercent;

    const netProfit =
      suggestedPrice - totalCost - platformValue - gatewayValue - taxValue;

    const actualProfitPercent = (netProfit / suggestedPrice) * 100;

    setCalcResult({
      totalCost,
      suggestedPrice,
      netProfit,
      profitPercent: actualProfitPercent,
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main>
        <Hero />
        <ProductGallery products={products} isLoading={isLoading} />
        <FeaturedProduct />
        <BrandStory />
        <Craftsmanship />

        {/* ==================== حِسبة ==================== */}
        <section
          style={{
            padding: "60px 16px",
            display: "flex",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              width: "100%",
              maxWidth: "960px",
              direction: "rtl",
            }}
          >
            <h2
              style={{
                fontSize: "28px",
                textAlign: "center",
                marginBottom: "32px",
              }}
            >
              حِسبة
            </h2>

            {/* مدخلات */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                gap: "12px",
              }}
            >
              {[
                ["cost", "تكلفة المنتج"],
                ["shipping", "الشحن"],
                ["packaging", "التغليف"],
                ["marketing", "التسويق"],
                ["platformFee", "عمولة المنصة %"],
                ["gatewayFee", "بوابة الدفع %"],
                ["tax", "الضريبة %"],
                ["profit", "نسبة الربح %"],
              ].map(([name, placeholder]) => (
                <input
                  key={name}
                  type="number"
                  value={(inputs as any)[name]}
                  onChange={(e) =>
                    handleInputChange(name as any, e.target.value)
                  }
                  placeholder={placeholder}
                  style={{
                    padding: "10px",
                    borderRadius: "6px",
                    border: "1px solid #ccc",
                    width: "100%",
                  }}
                />
              ))}
            </div>

            {/* زر الحساب */}
            <button
              onClick={handleCalculate}
              style={{
                marginTop: "32px",
                background: "#111827",
                color: "white",
                padding: "12px 20px",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer",
                width: "100%",
                maxWidth: "260px",
                display: "block",
                marginInline: "auto",
              }}
            >
              احسب السعر المقترح
            </button>

            {/* النتائج */}
            {calcResult && (
              <div
                style={{
                  marginTop: "40px",
                  display: "flex",
                  justifyContent: "center",
                }}
              >
                <div
                  style={{
                    background: "#0f172a",
                    color: "white",
                    padding: "24px 28px",
                    borderRadius: "16px",
                    boxShadow: "0 12px 30px rgba(15, 23, 42, 0.4)",
                    maxWidth: "420px",
                    width: "100%",
                    direction: "rtl",
                  }}
                >
                  <h3
                    style={{
                      fontSize: "20px",
                      fontWeight: "600",
                      marginBottom: "16px",
                    }}
                  >
                    النتيجة:
                  </h3>

                  <p>إجمالي التكلفة: {calcResult.totalCost.toFixed(2)} ر.س</p>
                  <p>
                    السعر المقترح للبيع: {calcResult.suggestedPrice.toFixed(2)}{" "}
                    ر.س
                  </p>
                  <p>صافي الربح: {calcResult.netProfit.toFixed(2)} ر.س</p>
                  <p>
                    نسبة الربح الفعلية: {calcResult.profitPercent.toFixed(2)}%
                  </p>
                </div>
              </div>
            )}
          </div>
        </section>

        <Footer />
      </main>
    </div>
  );
}
