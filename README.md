# Relatório de Chamados

Numa fila de suporte, um chamado antigo pode passar despercebido no meio dos novos.
Este projeto classifica os chamados pelo tempo em aberto e mostra quais atender primeiro.

## O que ele faz

- Classifica cada chamado:
  - **Crítico:** 48 horas ou mais
  - **Urgente:** de 24 até menos de 48 horas
  - **Normal:** menos de 24 horas
- Separa os chamados com dados inválidos e informa o motivo.
- Converte horas recebidas como texto (`"50"`) em número.

## Exemplo

```
=== CHAMADOS CRÍTICOS ===
#101 - Ana: 50h
#103 - Carol: 48h
#107 - Gabi: 50h
Total: 3
```

## Como rodar

É preciso ter o [Node.js](https://nodejs.org) instalado.

```bash
node index.js
```

## O que aprendi

- Separar regras de negócio, dados e apresentação.
- Validar os dados na entrada, para evitar erros silenciosos.
- Filtrar e transformar listas com `filter` e `map`.