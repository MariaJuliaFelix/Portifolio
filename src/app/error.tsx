"use client"

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-2">Erro</h1>
        <p className="text-muted-foreground mb-4">Algo deu errado.</p>
        <button
          onClick={reset}
          className="px-4 py-2 bg-foreground text-background rounded-lg text-sm"
        >
          Tentar novamente
        </button>
      </div>
    </div>
  );
}
