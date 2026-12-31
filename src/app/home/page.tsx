import MainTemplate from "@/components/templates/main-template";
import ProductCard from "@/components/molecules/product-card";
import { products } from "@/data/products";

// 반복되는 값들을 분리하기
// 지금 페이지에서는
// molecule: SearchForm, ProductCard
// atom: Button, Input

export default function HomePage() {
  return (
    <MainTemplate>
      <h1 className="text-2xl font-bold">인기 상품</h1>
      <ul className="mt-6 grid grid-cols-3 gap-4">
        {products.map((product) => (
          <ProductCard key={product.id} {...product} />
        ))}
      </ul>
    </MainTemplate>
  );
}
