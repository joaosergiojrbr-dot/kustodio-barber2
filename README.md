# KUSTODIO Barber

Site institucional da KUSTODIO Barber.

## Inclui

- Agendamento online pelo [Buk](https://buk.pt/kustodio-barber)
- Botão direto para WhatsApp: +351 912 079 387
- Ligação para Instagram: [@kbarber_ofc](https://www.instagram.com/kbarber_ofc/)
- Métodos de pagamento: MB WAY, cartão Multibanco, dinheiro e Revolut Pay
- Espaço para avaliações e fotos do Google Maps

## Publicar na Vercel

1. Envie os ficheiros deste projeto para um repositório no GitHub.
2. Entre em [vercel.com](https://vercel.com) com a mesma conta do GitHub.
3. Clique em **Add New** → **Project**.
4. Selecione este repositório e clique em **Deploy**.

## Ativar avaliações e fotos do Google

1. Crie um projeto no [Google Cloud Console](https://console.cloud.google.com/).
2. Ative a **Places API (New)** e configure o faturamento.
3. Crie uma chave de API e restrinja-a para a Places API (New).
4. Na Vercel, abra **Settings** → **Environment Variables**.
5. Crie a variável `GOOGLE_MAPS_API_KEY` e cole a chave como valor.
6. Faça um novo deploy do projeto.

> Nunca coloque a chave da API no GitHub ou diretamente no código do site.
