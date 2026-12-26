import WakingNotice from "@/components/WakingNotice";

export default function ProductLoading() {
    return (
        <main className="mx-auto max-w-6xl px-4 py-8">
            <p role="status" className="sr-only">
                Carregando produto...
            </p>

            <div aria-hidden="true" className="animate-pulse">
                <div className="h-4 w-56 rounded bg-line" />

                <div className="mt-6 grid gap-10 lg:grid-cols-2">
                    <div className="aspect-square rounded-lg bg-line" />

                    <div>
                        <div className="h-4 w-24 rounded bg-line" />
                        <div className="mt-2 h-9 w-3/4 rounded bg-line" />
                        <div className="mt-4 h-9 w-40 rounded bg-line" />
                        <div className="mt-2 h-4 w-48 rounded bg-line" />
                        <div className="mt-8 h-32 rounded bg-line" />
                        <div className="mt-6 h-12 rounded bg-line" />
                    </div>
                </div>
            </div>

            <WakingNotice />
        </main>
    );
}
