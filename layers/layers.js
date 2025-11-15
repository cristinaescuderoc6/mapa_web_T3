var wms_layers = [];

var format_departamento_0 = new ol.format.GeoJSON();
var features_departamento_0 = format_departamento_0.readFeatures(json_departamento_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_departamento_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_departamento_0.addFeatures(features_departamento_0);
var lyr_departamento_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_departamento_0, 
                style: style_departamento_0,
                popuplayertitle: 'departamento',
                interactive: true,
                title: '<img src="styles/legend/departamento_0.png" /> departamento'
            });
var format_iiee_1 = new ol.format.GeoJSON();
var features_iiee_1 = format_iiee_1.readFeatures(json_iiee_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_iiee_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_iiee_1.addFeatures(features_iiee_1);
var lyr_iiee_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_iiee_1, 
                style: style_iiee_1,
                popuplayertitle: 'iiee',
                interactive: true,
                title: '<img src="styles/legend/iiee_1.png" /> iiee'
            });
var format_vias_2 = new ol.format.GeoJSON();
var features_vias_2 = format_vias_2.readFeatures(json_vias_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_vias_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_vias_2.addFeatures(features_vias_2);
var lyr_vias_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_vias_2, 
                style: style_vias_2,
                popuplayertitle: 'vias',
                interactive: true,
                title: '<img src="styles/legend/vias_2.png" /> vias'
            });
var format_rios_quebradas_3 = new ol.format.GeoJSON();
var features_rios_quebradas_3 = format_rios_quebradas_3.readFeatures(json_rios_quebradas_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_rios_quebradas_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_rios_quebradas_3.addFeatures(features_rios_quebradas_3);
var lyr_rios_quebradas_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_rios_quebradas_3, 
                style: style_rios_quebradas_3,
                popuplayertitle: 'rios_quebradas',
                interactive: true,
                title: '<img src="styles/legend/rios_quebradas_3.png" /> rios_quebradas'
            });
var format_provincia_tacna_4 = new ol.format.GeoJSON();
var features_provincia_tacna_4 = format_provincia_tacna_4.readFeatures(json_provincia_tacna_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_provincia_tacna_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_provincia_tacna_4.addFeatures(features_provincia_tacna_4);
var lyr_provincia_tacna_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_provincia_tacna_4, 
                style: style_provincia_tacna_4,
                popuplayertitle: 'provincia_tacna',
                interactive: true,
                title: '<img src="styles/legend/provincia_tacna_4.png" /> provincia_tacna'
            });

lyr_departamento_0.setVisible(true);lyr_iiee_1.setVisible(true);lyr_vias_2.setVisible(true);lyr_rios_quebradas_3.setVisible(true);lyr_provincia_tacna_4.setVisible(true);
var layersList = [lyr_departamento_0,lyr_iiee_1,lyr_vias_2,lyr_rios_quebradas_3,lyr_provincia_tacna_4];
lyr_departamento_0.set('fieldAliases', {'fid': 'fid', 'NOMBDEP': 'NOMBDEP', 'COUNT': 'COUNT', 'FIRST_IDDP': 'FIRST_IDDP', 'HECTARES': 'HECTARES', 'video': 'video', 'wiki': 'wiki', 'imagen': 'imagen', });
lyr_iiee_1.set('fieldAliases', {'fid': 'fid', 'Código Modular': 'Código Modular', 'Anexo': 'Anexo', 'Nombre de SS.EE.': 'Nombre de SS.EE.', 'Ubigeo': 'Ubigeo', 'Departamento': 'Departamento', 'Provincia': 'Provincia', 'Distrito': 'Distrito', 'Código DRE/UGEL': 'Código DRE/UGEL', 'DRE / UGEL': 'DRE / UGEL', 'Centro Poblado': 'Centro Poblado', 'Código Centro Poblado': 'Código Centro Poblado', 'Código Local': 'Código Local', 'Dirección': 'Dirección', 'Nivel / Modalidad': 'Nivel / Modalidad', 'Gestion / Dependencia': 'Gestion / Dependencia', 'Altitud': 'Altitud', 'Fuente de coordenadas': 'Fuente de coordenadas', });
lyr_vias_2.set('fieldAliases', {'fid': 'fid', 'RODADURA': 'RODADURA', 'COD_DS11': 'COD_DS11', 'COD_DS12': 'COD_DS12', 'TRAY_DS12': 'TRAY_DS12', 'TRAY_DS11': 'TRAY_DS11', 'UBIGEO': 'UBIGEO', 'DEP': 'DEP', 'PROV': 'PROV', 'COD_DEP': 'COD_DEP', 'COD_PROV': 'COD_PROV', 'LONG_KM': 'LONG_KM', 'OBS': 'OBS', 'SENTIDO': 'SENTIDO', 'BASE': 'BASE', 'DATA': 'DATA', 'FECHA_ACTU': 'FECHA_ACTU', 'FUENTE': 'FUENTE', 'COD_RODADU': 'COD_RODADU', 'NOMBDIST': 'NOMBDIST', 'CAPITAL': 'CAPITAL', });
lyr_rios_quebradas_3.set('fieldAliases', {'fid': 'fid', 'Rasgo_Prin': 'Rasgo_Prin', 'Rasgo_Secu': 'Rasgo_Secu', 'Nombre': 'Nombre', 'Longitud': 'Longitud', });
lyr_provincia_tacna_4.set('fieldAliases', {'fid': 'fid', 'COUNT': 'COUNT', 'FIRST_IDPR': 'FIRST_IDPR', 'NOMBPROV': 'Nombre de la provincia', 'FIRST_NOMB': 'Nombre del departamento', 'LAST_DCTO': 'LAST_DCTO', 'LAST_LEY': 'LAST_LEY', 'FIRST_FECH': 'FIRST_FECH', 'LAST_FECHA': 'LAST_FECHA', 'MIN_SHAPE_': 'MIN_SHAPE_', 'ha': 'ha', 'video': 'video informativo', 'wikipedia': 'informacion de la provincia', 'imagen_web': 'localizacion de la provincia', 'imagen': 'ubicacion de la provincia ', });
lyr_departamento_0.set('fieldImages', {'fid': 'TextEdit', 'NOMBDEP': 'TextEdit', 'COUNT': 'TextEdit', 'FIRST_IDDP': 'TextEdit', 'HECTARES': 'TextEdit', 'video': 'TextEdit', 'wiki': 'TextEdit', 'imagen': 'TextEdit', });
lyr_iiee_1.set('fieldImages', {'fid': 'TextEdit', 'Código Modular': 'TextEdit', 'Anexo': 'TextEdit', 'Nombre de SS.EE.': 'TextEdit', 'Ubigeo': 'TextEdit', 'Departamento': 'TextEdit', 'Provincia': 'TextEdit', 'Distrito': 'TextEdit', 'Código DRE/UGEL': 'TextEdit', 'DRE / UGEL': 'TextEdit', 'Centro Poblado': 'TextEdit', 'Código Centro Poblado': 'TextEdit', 'Código Local': 'TextEdit', 'Dirección': 'TextEdit', 'Nivel / Modalidad': 'TextEdit', 'Gestion / Dependencia': 'TextEdit', 'Altitud': 'TextEdit', 'Fuente de coordenadas': 'TextEdit', });
lyr_vias_2.set('fieldImages', {'fid': 'Hidden', 'RODADURA': 'Hidden', 'COD_DS11': 'Hidden', 'COD_DS12': 'Hidden', 'TRAY_DS12': 'Hidden', 'TRAY_DS11': 'Hidden', 'UBIGEO': 'Hidden', 'DEP': 'Hidden', 'PROV': 'Hidden', 'COD_DEP': 'ExternalResource', 'COD_PROV': 'ExternalResource', 'LONG_KM': 'Hidden', 'OBS': 'ExternalResource', 'SENTIDO': 'TextEdit', 'BASE': 'Hidden', 'DATA': 'Hidden', 'FECHA_ACTU': 'Hidden', 'FUENTE': 'Hidden', 'COD_RODADU': 'Hidden', 'NOMBDIST': 'Hidden', 'CAPITAL': 'TextEdit', });
lyr_rios_quebradas_3.set('fieldImages', {'fid': 'TextEdit', 'Rasgo_Prin': 'Hidden', 'Rasgo_Secu': 'Hidden', 'Nombre': 'TextEdit', 'Longitud': 'Hidden', });
lyr_provincia_tacna_4.set('fieldImages', {'fid': 'Hidden', 'COUNT': 'Hidden', 'FIRST_IDPR': 'Hidden', 'NOMBPROV': 'TextEdit', 'FIRST_NOMB': 'TextEdit', 'LAST_DCTO': 'Hidden', 'LAST_LEY': 'Hidden', 'FIRST_FECH': 'Hidden', 'LAST_FECHA': 'Hidden', 'MIN_SHAPE_': 'Hidden', 'ha': 'Hidden', 'video': 'TextEdit', 'wikipedia': 'TextEdit', 'imagen_web': 'TextEdit', 'imagen': 'ExternalResource', });
lyr_departamento_0.set('fieldLabels', {'fid': 'no label', 'NOMBDEP': 'no label', 'COUNT': 'no label', 'FIRST_IDDP': 'no label', 'HECTARES': 'no label', 'video': 'no label', 'wiki': 'no label', 'imagen': 'no label', });
lyr_iiee_1.set('fieldLabels', {'fid': 'no label', 'Código Modular': 'no label', 'Anexo': 'hidden field', 'Nombre de SS.EE.': 'inline label - visible with data', 'Ubigeo': 'inline label - visible with data', 'Departamento': 'inline label - visible with data', 'Provincia': 'inline label - visible with data', 'Distrito': 'inline label - visible with data', 'Código DRE/UGEL': 'no label', 'DRE / UGEL': 'no label', 'Centro Poblado': 'no label', 'Código Centro Poblado': 'no label', 'Código Local': 'no label', 'Dirección': 'no label', 'Nivel / Modalidad': 'no label', 'Gestion / Dependencia': 'no label', 'Altitud': 'no label', 'Fuente de coordenadas': 'no label', });
lyr_vias_2.set('fieldLabels', {'fid': 'inline label - always visible', 'RODADURA': 'header label - always visible', 'COD_DS11': 'inline label - visible with data', 'COD_DS12': 'no label', 'TRAY_DS12': 'no label', 'TRAY_DS11': 'inline label - always visible', 'UBIGEO': 'no label', 'DEP': 'no label', 'PROV': 'header label - visible with data', 'COD_DEP': 'header label - always visible', 'COD_PROV': 'header label - always visible', 'LONG_KM': 'hidden field', 'OBS': 'hidden field', 'SENTIDO': 'inline label - visible with data', 'BASE': 'header label - visible with data', 'DATA': 'header label - visible with data', 'FECHA_ACTU': 'no label', 'FUENTE': 'no label', 'COD_RODADU': 'no label', 'NOMBDIST': 'inline label - always visible', 'CAPITAL': 'header label - always visible', });
lyr_rios_quebradas_3.set('fieldLabels', {'fid': 'no label', 'Rasgo_Prin': 'no label', 'Rasgo_Secu': 'no label', 'Nombre': 'header label - always visible', 'Longitud': 'no label', });
lyr_provincia_tacna_4.set('fieldLabels', {'NOMBPROV': 'header label - visible with data', 'FIRST_NOMB': 'header label - visible with data', 'video': 'inline label - visible with data', 'wikipedia': 'inline label - visible with data', 'imagen_web': 'inline label - visible with data', 'imagen': 'inline label - visible with data', });
lyr_provincia_tacna_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});