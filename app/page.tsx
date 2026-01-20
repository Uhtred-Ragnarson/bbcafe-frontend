// app/page.tsx
import { getMenu } from "../scripts/lib/api";

export default async function MenuPage() {
  const menu = await getMenu();

  return (
    <main className="p-4">
      <h1 className="text-xl font-bold">Menu</h1>
      {menu.items.map((item: any) => (
        <div key={item.id} className="border p-3 mt-2">
          <p>{item.name}</p>
          <p>₹{item.price}</p>
        </div>
      ))}
    </main>
  );
}
