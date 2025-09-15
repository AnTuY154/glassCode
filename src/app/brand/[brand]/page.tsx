"use client";

import { modelImages } from "@/app/page";
import Link from "next/link";
import { useParams } from "next/navigation";

const brandModels: Record<string, string[]> = {
  Chopard: ["VCH356S", "VCHS767"],
  "Chrome Hearts": [],
  Crystal: [],
  "Gentle Monster": [],
  "Kính Bóng đá": [],
  "Kính lão": [],
  "Kính thể thao": [],
  Parim: [],
  Soufiae: [],
  Tommy: ["TH2003", "TH2004", "TH2005"],
};

export default function BrandPage() {
  const params = useParams();
  const brandName = decodeURIComponent(params.brand as string);
  const models = brandModels[brandName] || [];

  console.log("Models for brand", brandName, modelImages[brandName]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Breadcrumb Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          {/* Breadcrumb Navigation */}
          <nav className="flex items-center space-x-2 text-sm text-gray-500 mb-4">
            <Link href="/" className="hover:text-gray-700 transition-colors">
              Trang chủ
            </Link>
            <svg
              className="w-4 h-4 mx-2"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 111.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                clipRule="evenodd"
              />
            </svg>
            <span className="text-gray-900 font-medium">{brandName}</span>
          </nav>

          {/* Page Title */}
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-1">
              👓 {brandName}
            </h1>
            <p className="text-gray-600">
              Khám phá các mẫu kính từ {brandName} • {models.length} mẫu
            </p>
          </div>
        </div>
      </header>

      {/* Models Grid */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {models.map((model) => (
            <Link
              key={model}
              href={`/model/${encodeURIComponent(
                brandName
              )}/${encodeURIComponent(model)}`}
              className="group"
            >
              <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden">
                {/* Model Preview Image */}
                <div className="h-64 bg-gray-100 relative overflow-hidden">
                  <img
                    loading="lazy"
                    src={`/Glass/${encodeURIComponent(
                      brandName
                    )}/${encodeURIComponent(model)}/${
                      modelImages[brandName]?.[`${model}`]?.[0]
                    }`}
                    alt={model}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.src =
                        "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iI2Y1ZjVmNSIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LXNpemU9IjE0IiBmaWxsPSIjOTk5IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBkeT0iLjNlbSI+Tm8gSW1hZ2U8L3RleHQ+PC9zdmc+";
                    }}
                  />
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center">
                    <div className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <svg
                        className="w-12 h-12"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                        />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Model Info */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                    {model}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4">
                    Mẫu kính {brandName} {model}
                  </p>

                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">Xem chi tiết</span>
                    <div className="text-blue-600 group-hover:text-blue-700 transition-colors">
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 5l7 7-7 7"
                        />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Empty State */}
        {models.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Không có mẫu kính nào
            </h3>
            <p className="text-gray-600">
              Thương hiệu {brandName} chưa có mẫu kính nào
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
