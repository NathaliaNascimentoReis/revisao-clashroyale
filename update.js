const cartasAtualizadas = cartas.map(carta => {
        return carta.id === id
            ? {
                ...carta,
                ...(nome      && { nome }),
                ...(elixir    && { elixir }),
                ...(raridade  && { raridade }),
                ...(foto      && { foto }),
                ...(tipo      && { tipo }),
                ...(evolucao !== undefined && { evolucao }),
                ...(dataUpdate && new Date(dataUpdate) >= new Date() && { dataUpdate })
            }
            : carta;
    });
    
    cartas.splice(0, cartas.length, ...cartasAtualizadas);

    const cartaNova = cartas.find(carta => carta.id === id);

    res.status(200).json({
        success: true,
        message: "Dados atualizados com sucesso",
        carta: cartaNova
    })

}
