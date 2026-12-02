---
title: Mapeamento de símbolos para copiador MT4 e MT5 com Node.js
description: Compare nomes de símbolos entre corretoras antes de testar a cópia. Exemplo local para identificar sufixos ambíguos e nomes sem correspondência.
---

# Confira os símbolos antes de testar um copiador MT4 ou MT5

[English](symbol-preflight.md) · [Español](symbol-preflight-es.md)

Uma corretora pode usar `EURUSD` e outra `EURUSD.a`. Nomes parecidos não comprovam que os instrumentos tenham o mesmo contrato, moeda ou unidade de lote. Este exemplo em Node.js gera uma lista para revisão antes de configurar a cópia.

Ele funciona localmente no Windows, macOS e Linux com Node.js 20 ou posterior. Não exige instalação de dependências, chave de API ou conexão com contas. Não abre operações nem altera o copiador.

## Execute o exemplo

Em uma cópia do repositório [NodeCopier](https://github.com/MetaRPC/NodeCopier):

```bash
node examples/symbol-preflight.cjs examples/symbols.demo.json
```

| Símbolo de origem | Candidatos no destino | Resultado |
| --- | --- | --- |
| EURUSD | EURUSD, EURUSD.a | `ambiguous`: confira os dois contratos antes de escolher |
| GBPUSD | GBPUSD.a | `review_candidate`: apenas semelhança no nome |
| USDJPY | USDJPY | `exact_name`: o contrato também precisa ser conferido |
| XAUUSD | nenhum | `no_name_match`: GOLD não é considerado equivalente automaticamente |

Um nome exato junto de outro candidato com prefixo ou sufixo continua sendo ambíguo. Todas as linhas incluem `requiresSpecificationReview: true`. Nenhum símbolo é selecionado automaticamente. O código de saída zero indica que a análise terminou, não que a configuração está pronta para operar.

## Compare suas próprias listas

Salve os nomes exportados de cada corretora em um arquivo JSON UTF-8:

```json
{
  "master": ["EURUSD", "XAUUSD"],
  "follower": ["EURUSD.a", "GOLD"]
}
```

Substitua o caminho do arquivo no comando. Cada lista aceita de 1 a 250 nomes. O exemplo remove espaços externos e duplicatas idênticas; procura candidatos por prefixo ou sufixo sem diferenciar maiúsculas de minúsculas. Ele não identifica aliases das corretoras nem consulta especificações em tempo real. Dados inválidos geram erro, em vez de omitir símbolos silenciosamente. Não inclua senhas ou identificadores de contas.

## Antes de conectar contas demo

1. Confirme o instrumento subjacente, tamanho do contrato, moedas de cotação e liquidação, unidades de lote e permissões de negociação nas duas corretoras.
2. Confira volume mínimo, máximo e incremento. O mesmo número de lotes pode representar exposições diferentes. Consulte o [guia de dimensionamento](sizing.md), em inglês.
3. Configure o mapeamento pelo fluxo compatível do servidor ou painel. Este exemplo não envia mapeamentos nem adiciona um método ao SDK.
4. Abra uma operação pequena em contas demo descartáveis e confira símbolo e volume na conta seguidora. Feche a operação e verifique os dois históricos. Depois teste pausa, retomada e registros de rejeição. As [receitas do ciclo de vida](recipes.md) estão em inglês.

Você também pode usar o [comparador de símbolos no navegador](https://mrpc.pro/tools/symbol-mapping?lang=pt&utm_source=github&utm_medium=referral&utm_campaign=copier_symbol_preflight_dec02&utm_content=node_pt_symbols) e consultar as [opções de copiador MT4/MT5](https://mrpc.pro/start/copier?lang=pt&utm_source=github&utm_medium=referral&utm_campaign=copier_symbol_preflight_dec02&utm_content=node_pt_setup).

A MetaRPC fornece APIs e software hospedado para desenvolvedores. Não investimos nem gerenciamos fundos de clientes. Terminais hospedados e copiadores em execução podem gerar cobranças mesmo com contas demo da corretora. Este exemplo local não solicita nenhum serviço.

## Testes locais

```bash
node --test tests/symbol-preflight.test.js
```

Estes testes usam dados de exemplo e verificam a interface de linha de comando. Eles não demonstram execução real em uma corretora. Os [resultados datados e a lista de aceitação](testing.md), em inglês, documentam os testes de negociação separadamente.
