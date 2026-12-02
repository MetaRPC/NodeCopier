---
title: Mapeo de símbolos para un copiador MT4 y MT5 con Node.js
description: Compara nombres de símbolos entre brókeres antes de una prueba de copia. Ejemplo local para detectar sufijos ambiguos y nombres sin coincidencia.
---

# Revisa los símbolos antes de probar un copiador MT4 o MT5

[English](symbol-preflight.md) · [Português](symbol-preflight-pt.md)

Un bróker puede utilizar `EURUSD` y otro `EURUSD.a`. Un nombre parecido no demuestra que ambos instrumentos tengan el mismo contrato, moneda o unidad de lote. Este ejemplo de Node.js genera una lista para revisar antes de configurar la copia.

Funciona localmente en Windows, macOS y Linux con Node.js 20 o posterior. No necesita instalar dependencias, introducir una clave API ni conectar cuentas. No abre operaciones ni modifica el copiador.

## Ejecuta el ejemplo

Desde una copia del repositorio [NodeCopier](https://github.com/MetaRPC/NodeCopier):

```bash
node examples/symbol-preflight.cjs examples/symbols.demo.json
```

| Símbolo de origen | Candidatos de destino | Resultado |
| --- | --- | --- |
| EURUSD | EURUSD, EURUSD.a | `ambiguous`: revisa ambos contratos antes de elegir |
| GBPUSD | GBPUSD.a | `review_candidate`: solo hay similitud de nombre |
| USDJPY | USDJPY | `exact_name`: también requiere revisar el contrato |
| XAUUSD | ninguno | `no_name_match`: no se presupone que GOLD sea equivalente |

Si existe un nombre exacto y otro candidato con prefijo o sufijo, el resultado sigue siendo ambiguo. Todas las filas incluyen `requiresSpecificationReview: true`. El programa no selecciona un símbolo automáticamente. El código de salida cero indica que terminó el análisis, no que la configuración esté lista para operar.

## Usa tus propias listas

Guarda un archivo JSON UTF-8 con los nombres exportados de cada bróker:

```json
{
  "master": ["EURUSD", "XAUUSD"],
  "follower": ["EURUSD.a", "GOLD"]
}
```

Sustituye la ruta del archivo en el comando. Cada lista admite entre 1 y 250 nombres. El ejemplo elimina espacios exteriores y duplicados idénticos; busca candidatos por prefijo o sufijo sin distinguir mayúsculas de minúsculas. No reconoce alias comerciales ni consulta especificaciones en tiempo real. Los datos inválidos producen un error; no se omiten símbolos silenciosamente. No incluyas contraseñas ni identificadores de cuenta.

## Antes de conectar cuentas demo

1. Confirma el instrumento subyacente, tamaño del contrato, moneda de cotización y liquidación, unidades de lote y permisos de negociación en ambos brókeres.
2. Revisa volumen mínimo, máximo y paso. El mismo número de lotes puede representar exposiciones distintas. Consulta la [guía de tamaños](sizing.md), en inglés.
3. Configura el mapeo mediante el flujo admitido por el servidor o el panel. Este ejemplo no carga mapeos ni añade un método al SDK.
4. Abre una operación pequeña en cuentas demo desechables, comprueba símbolo y volumen en la cuenta seguidora, ciérrala y revisa ambos historiales. Después verifica pausa, reanudación y registros de rechazo. Las [recetas del ciclo de vida](recipes.md) están en inglés.

También puedes usar el [comparador de símbolos en el navegador](https://mrpc.pro/tools/symbol-mapping?lang=es&utm_source=github&utm_medium=referral&utm_campaign=copier_symbol_preflight_dec02&utm_content=node_es_symbols) y consultar las [opciones del copiador MT4/MT5](https://mrpc.pro/start/copier?lang=es&utm_source=github&utm_medium=referral&utm_campaign=copier_symbol_preflight_dec02&utm_content=node_es_setup).

MetaRPC proporciona APIs y software alojado para desarrolladores. No invertimos ni gestionamos fondos de clientes. Los terminales alojados y los copiadores en funcionamiento pueden generar cargos incluso con cuentas demo del bróker. Este ejemplo local no solicita ningún servicio.

## Pruebas locales

```bash
node --test tests/symbol-preflight.test.js
```

Estas pruebas utilizan datos de ejemplo y verifican la línea de comandos. No demuestran ejecución real en un bróker. Los [resultados fechados y la lista de aceptación](testing.md), en inglés, documentan las pruebas de negociación por separado.
