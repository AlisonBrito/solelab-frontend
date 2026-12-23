// Mesmas medidas do ProductCard, para a página não "pular" quando os produtos chegam
export default function ProductCardSkeleton() {
    return (
        <div className="bg-white sm:overflow-hidden sm:rounded-lg sm:border">
            <div className="aspect-square bg-line sm:aspect-[6/5]" />
            <div className="space-y-2 px-3 pb-2 pt-3 sm:p-4">
                <div className="h-3 w-1/3 rounded bg-line" />
                <div className="h-10 w-full rounded bg-line" />
                <div className="h-5 w-1/2 rounded bg-line" />
                <div className="h-3 w-2/3 rounded bg-line" />
            </div>
        </div>
    );
}
