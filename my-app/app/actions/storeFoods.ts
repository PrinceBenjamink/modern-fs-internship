"use server";
import { prisma } from "@/lib/prisma";

export async function storeProducts(products: { id: number; title: string; description: string; price: number }[]) {
    for (const product of products) {
        const exists = await prisma.products.findUnique({ where: { id: product.id } });
        if (!exists) {
            await prisma.products.create({
                data: {
                    id: product.id,
                    name: product.title,
                    description: product.description,
                    price: product.price,
                },
            });
        }
    }
}
