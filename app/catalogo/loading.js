import ProductCardSkeleton from "@/components/ProductCardSkeleton";
import WakingNotice from "@/components/WakingNotice";

export default function CatalogLoading() {
    return (
        <main className="mx-auto max-w-6xl px-4 py-8">
            <p role="status" className="sr-only">
                Carregando produtos...
            </p>

            <div aria-hidden="true" className="animate-pulse">
                <div className="h-4 w-40 rounded bg-line" />
                <div className="mt-2 h-9 w-64 rounded bg-line" />

                <div className="mt-6 grid gap-4 lg:mt-8 lg:grid-cols-[260px_1fr] lg:gap-8">
                    <div className="h-12 rounded-lg bg-line lg:h-[32rem]" />

                    <div>
                        <div className="h-13 rounded-lg bg-line" />
                        <div className="-mx-4 mt-6 grid grid-cols-2 gap-x-1 gap-y-6 sm:mx-0 sm:gap-4 lg:grid-cols-3">
                            {Array.from({ length: 6 }, (_, index) => (
                                <ProductCardSkeleton key={index} />
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            <WakingNotice />
        </main>
    );
}
