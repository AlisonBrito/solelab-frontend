import ProductCardSkeleton from "@/components/ProductCardSkeleton";
import WakingNotice from "@/components/WakingNotice";

export default function HomeLoading() {
    return (
        <main>
            <p role="status" className="sr-only">
                Carregando a página...
            </p>

            <div aria-hidden="true" className="animate-pulse">
                <div className="min-h-[420px] bg-line md:min-h-[560px]" />

                <div className="mx-auto max-w-6xl px-4 py-12">
                    <div className="h-8 w-64 rounded bg-line" />
                    <div className="mt-8 grid gap-4 sm:grid-cols-3">
                        {Array.from({ length: 3 }, (_, index) => (
                            <ProductCardSkeleton key={index} />
                        ))}
                    </div>
                </div>
            </div>

            <WakingNotice />
        </main>
    );
}
