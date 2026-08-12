"use client"

import React from "react"

export default function NotFound(): React.JSX.Element {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-2">404</h1>
        <p className="text-muted-foreground">Página não encontrada.</p>
        <a href="/" className="text-sm underline mt-4 inline-block">Voltar ao início</a>
      </div>
    </div>
  )
}
