/**
 * Script: Verificação de Links/Fontes e Exportação Padronizada de PDF
 * Autor: Diego Rodrigo Silva Viana
 * Ambiente: Adobe InDesign (ExtendScript / JSX)
 * Descrição: Valida vínculos de imagens, verifica texto estourado (overset)
 *            e exporta o arquivo fechado em PDF na mesma pasta do original.
 */

#target "indesign"

(function () {
    if (app.documents.length === 0) {
        alert("Nenhum documento aberto para exportação.");
        return;
    }

    var doc = app.activeDocument;

    if (!doc.saved) {
        alert("Salve o documento (.indd) antes de executar o fechamento.");
        return;
    }

    // 1. Verifica links quebrados ou desatualizados
    var linksComProblema = 0;
    for (var i = 0; i < doc.links.length; i++) {
        var status = doc.links[i].status;
        if (status === LinkStatus.LINK_MISSING || status === LinkStatus.LINK_OUT_OF_DATE) {
            linksComProblema++;
        }
    }

    if (linksComProblema > 0) {
        alert("Atenção: Existem " + linksComProblema + " vínculo(s) ausente(s) ou desatualizado(s). Corrija antes de exportar.");
        return;
    }

    // 2. Verifica caixas de texto com texto estourado (overset text)
    var paginasComEstouro = [];
    for (var j = 0; j < doc.textFrames.length; j++) {
        if (doc.textFrames[j].overflows) {
            var pagina = doc.textFrames[j].parentPage;
            paginasComEstouro.push(pagina ? pagina.name : "Área de trabalho");
        }
    }

    if (paginasComEstouro.length > 0) {
        alert("Erro de fechamento: Texto estourado detectado na(s) página(s): " + paginasComEstouro.join(", "));
        return;
    }

    // 3. Exporta PDF com preset de alta qualidade
    var pastaDestino = doc.filePath;
    var nomeBase = doc.name.replace(/\.indd$/i, "");
    var arquivoPDF = new File(pastaDestino + "/" + nomeBase + "_FECHADO.pdf");

    var preset = app.pdfExportPresets.itemByName("[High Quality Print]");
    if (!preset.isValid) {
        preset = app.pdfExportPresets[0];
    }

    doc.exportFile(ExportFormat.PDF_TYPE, arquivoPDF, false, preset);
    alert("Arquivo exportado com sucesso em:\n" + arquivoPDF.fsName);
})();
