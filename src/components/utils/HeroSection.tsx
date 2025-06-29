import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  Heart,
  Search,
  Shield,
  ShoppingBag,
  Star,
  TrendingUp,
  Truck,
} from "lucide-react";
import { Link } from "react-router-dom";
import { Badge } from "../ui/badge";
import { Card, CardContent } from "../ui/card";

export default function HeroSection() {
  const features = [
    { icon: Shield, text: "Secure Shopping" },
    { icon: Truck, text: "Free Delivery" },
    { icon: Star, text: "Top Quality" },
  ];

  const trendingProducts = [
    { name: "Wireless Earbuds", price: "$89", rating: 4.8, image: "🎧" },
    { name: "Smart Watch", price: "$199", rating: 4.9, image: "⌚" },
    { name: "Laptop Stand", price: "$49", rating: 4.7, image: "💻" },
  ];
  return (
    <section className="container relative min-h-[calc(100vh-30rem)] flex items-center justify-center overflow-hidden bg-gradient-to-br from-background via-background to-background">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-[0.02] dark:opacity-[0.05]"></div>

      {/* Floating Elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-blue-500/10 rounded-full blur-xl animate-pulse"></div>
      <div className="absolute top-40 right-20 w-32 h-32 bg-purple-500/10 rounded-full blur-xl animate-pulse delay-1000"></div>
      <div className="absolute bottom-20 left-1/4 w-24 h-24 bg-pink-500/10 rounded-full blur-xl animate-pulse delay-500"></div>

      <div className="container mx-auto px-4 py-12 lg:py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <Badge
                variant="secondary"
                className="px-4 py-2 text-sm font-medium"
              >
                <TrendingUp className="w-4 h-4 mr-2" />
                #1 Shopping Experience
              </Badge>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                <span className="bg-gradient-to-r from-slate-900 to-slate-600 dark:from-white dark:to-slate-300 bg-clip-text text-transparent">
                  Discover Your
                </span>
                <br />
                <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent">
                  Perfect Style
                </span>
              </h1>

              <p className="text-lg text-muted-foreground max-w-lg leading-relaxed">
                Explore thousands of premium products with exclusive deals, fast
                shipping, and unmatched quality. Your perfect purchase is just a
                click away.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                className="group bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold px-8 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <ShoppingBag className="w-5 h-5 mr-2" />
                <Link to="/products" className="flex items-center">
                  Shop Now
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>

              <Button
                variant="outline"
                size="lg"
                className="border-2 font-semibold px-8 py-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-all duration-300"
              >
                <Search className="w-5 h-5 mr-2" />
                Browse Categories
              </Button>
            </div>

            {/* Features */}
            <div className="flex flex-wrap gap-6 pt-4">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 text-sm text-muted-foreground"
                >
                  <feature.icon className="w-5 h-5 text-blue-600" />
                  <span className="font-medium">{feature.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Content - Product Showcase */}
          <div className="relative">
            <div className="grid grid-cols-1 gap-4">
              <Card className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border-0 shadow-2xl">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold">Trending Now</h3>
                    <Badge variant="destructive" className="bg-red-500">
                      Hot
                    </Badge>
                  </div>

                  <div className="space-y-4">
                    {trendingProducts.map((product, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between p-3 rounded-lg bg-slate-50 dark:bg-slate-700/50 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors cursor-pointer"
                      >
                        <div className="flex items-center gap-3">
                          <div className="text-2xl">{product.image}</div>
                          <div>
                            <p className="font-medium text-sm">
                              {product.name}
                            </p>
                            <div className="flex items-center gap-1">
                              <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                              <span className="text-xs text-muted-foreground">
                                {product.rating}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-sm">{product.price}</p>
                          <Heart className="w-4 h-4 text-muted-foreground hover:text-red-500 transition-colors ml-auto mt-1" />
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Stats Card */}
              <div className="grid grid-cols-2 gap-4">
                <Card className="bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-blue-950/50 dark:to-indigo-950/50 border-0">
                  <CardContent className="p-4 text-center">
                    <div className="text-2xl font-bold text-blue-600">10k+</div>
                    <div className="text-sm text-muted-foreground">
                      Products
                    </div>
                  </CardContent>
                </Card>
                <Card className="bg-gradient-to-br from-purple-50 to-pink-100 dark:from-purple-950/50 dark:to-pink-950/50 border-0">
                  <CardContent className="p-4 text-center">
                    <div className="text-2xl font-bold text-purple-600">
                      50k+
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Happy Customers
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full opacity-20 blur-xl"></div>
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-gradient-to-r from-green-400 to-blue-500 rounded-full opacity-20 blur-xl"></div>
          </div>
        </div>
      </div>

      {/* Bottom Wave */}
    </section>
  );
}
