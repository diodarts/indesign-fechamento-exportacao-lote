# Validação de Preflight e Exportação Automatizada de PDF (InDesign)

Rotina em **ExtendScript (`.jsx`)** voltada à prevenção de erros de fechamento gráfico e padronização de exportação de arquivos PDF no fluxo de produção editorial.

## Problema Resolvido
Falhas como imagens desatualizadas, vínculos quebrados ou texto oculto em caixas estouradas (*overset text*) comprometem a qualidade final de apostilas e livros didáticos. Este script automatiza a checagem técnica antes da geração do arquivo final.

## Funcionalidades
- Varredura completa de todos os vínculos (`Links`) do documento.
- Detecção automática de caixas de texto com estouro (`overflows`), apontando a página exata da ocorrência.
- Exportação automatizada em PDF padronizado no diretório raiz do projeto.

## Tecnologias Utilizadas
- Adobe InDesign
- ExtendScript (`.jsx`)

## Como Usar
1. Copie `exportar_pdf_editorial.jsx` para a pasta de scripts do InDesign.
2. Salve o documento `.indd` e execute o script pelo painel **Scripts**.
3. Se não houver vínculos quebrados nem texto estourado, o PDF `<nome>_FECHADO.pdf` é gerado na mesma pasta do arquivo.

## Autor
**Diego Rodrigo Silva Viana**
