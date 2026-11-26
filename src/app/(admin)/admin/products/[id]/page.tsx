import ProductForm from "@/components/admin/product-form";

export default async function EditProductPage(props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">تعديل منتج</h1>
      <ProductForm productId={params.id} />
    </div>
  );
}
