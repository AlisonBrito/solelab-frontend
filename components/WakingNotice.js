// A API gratuita dorme sem visitas e leva até 1 minuto para acordar.
// O aviso já vem na página, invisível; o CSS (.waking-notice em globals.css)
// só o mostra depois de 3 segundos, para não piscar quando a API já está acordada.
export default function WakingNotice() {
    return (
        <div className="waking-notice pointer-events-none fixed inset-x-4 bottom-6 z-40 mx-auto max-w-md rounded-lg bg-brand p-5 text-center text-white shadow-xl">
            <p className="font-bold">Inicializando a loja...</p>
            <p className="mt-1 text-sm text-white/80">
                O servidor gratuito estava em repouso e está ligando. Isso pode levar
                até 1 minuto, e a página abre sozinha.
            </p>
            <div
                aria-hidden="true"
                className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/20"
            >
                <div className="waking-bar h-full rounded-full bg-accent" />
            </div>
        </div>
    );
}
