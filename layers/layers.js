var wms_layers = [];


        var lyr_GooglecnSatellite_0 = new ol.layer.Tile({
            'title': 'Google.cn Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' &nbsp &middot; <a href="https://www.google.com/intl/zh-CN_cn/permissions/geoguidelines/attr-guide.html">地图数据 ©2016 Google</a>',
                url: 'http://www.google.cn/maps/vt?lyrs=s@189&gl=cn&x={x}&y={y}&z={z}'
            })
        });
var format_PM25SOPAULO_1 = new ol.format.GeoJSON();
var features_PM25SOPAULO_1 = format_PM25SOPAULO_1.readFeatures(json_PM25SOPAULO_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PM25SOPAULO_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PM25SOPAULO_1.addFeatures(features_PM25SOPAULO_1);
var lyr_PM25SOPAULO_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PM25SOPAULO_1, 
                style: style_PM25SOPAULO_1,
                popuplayertitle: 'PM2,5 SÃO PAULO',
                interactive: true,
    title: 'PM2,5 SÃO PAULO<br />\
    <img src="styles/legend/PM25SOPAULO_1_0.png" /> 7 - 10<br />\
    <img src="styles/legend/PM25SOPAULO_1_1.png" /> 10 - 12<br />\
    <img src="styles/legend/PM25SOPAULO_1_2.png" /> 12 - 14<br />\
    <img src="styles/legend/PM25SOPAULO_1_3.png" /> 14 - 16<br />\
    <img src="styles/legend/PM25SOPAULO_1_4.png" /> 16 - 20<br />\
    <img src="styles/legend/PM25SOPAULO_1_5.png" /> 20 - 23<br />\
    <img src="styles/legend/PM25SOPAULO_1_6.png" /> 23 - 27<br />' });
var format_PM25SANTIAGO_2 = new ol.format.GeoJSON();
var features_PM25SANTIAGO_2 = format_PM25SANTIAGO_2.readFeatures(json_PM25SANTIAGO_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PM25SANTIAGO_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PM25SANTIAGO_2.addFeatures(features_PM25SANTIAGO_2);
var lyr_PM25SANTIAGO_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PM25SANTIAGO_2, 
                style: style_PM25SANTIAGO_2,
                popuplayertitle: 'PM2,5 SANTIAGO',
                interactive: true,
    title: 'PM2,5 SANTIAGO<br />\
    <img src="styles/legend/PM25SANTIAGO_2_0.png" /> 7 - 10<br />\
    <img src="styles/legend/PM25SANTIAGO_2_1.png" /> 10 - 12<br />\
    <img src="styles/legend/PM25SANTIAGO_2_2.png" /> 12 - 14<br />\
    <img src="styles/legend/PM25SANTIAGO_2_3.png" /> 14 - 16<br />\
    <img src="styles/legend/PM25SANTIAGO_2_4.png" /> 16 - 20<br />\
    <img src="styles/legend/PM25SANTIAGO_2_5.png" /> 20 - 23<br />\
    <img src="styles/legend/PM25SANTIAGO_2_6.png" /> 23 - 30<br />' });
var format_PM25CidadedoMxico_3 = new ol.format.GeoJSON();
var features_PM25CidadedoMxico_3 = format_PM25CidadedoMxico_3.readFeatures(json_PM25CidadedoMxico_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PM25CidadedoMxico_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PM25CidadedoMxico_3.addFeatures(features_PM25CidadedoMxico_3);
var lyr_PM25CidadedoMxico_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PM25CidadedoMxico_3, 
                style: style_PM25CidadedoMxico_3,
                popuplayertitle: 'PM2,5 Cidade do México',
                interactive: true,
    title: 'PM2,5 Cidade do México<br />\
    <img src="styles/legend/PM25CidadedoMxico_3_0.png" /> 7 - 10<br />\
    <img src="styles/legend/PM25CidadedoMxico_3_1.png" /> 10 - 12<br />\
    <img src="styles/legend/PM25CidadedoMxico_3_2.png" /> 12 - 14<br />\
    <img src="styles/legend/PM25CidadedoMxico_3_3.png" /> 14 - 16<br />\
    <img src="styles/legend/PM25CidadedoMxico_3_4.png" /> 16 - 20<br />\
    <img src="styles/legend/PM25CidadedoMxico_3_5.png" /> 20 - 23<br />\
    <img src="styles/legend/PM25CidadedoMxico_3_6.png" /> 23 - 27<br />' });

lyr_GooglecnSatellite_0.setVisible(true);lyr_PM25SOPAULO_1.setVisible(true);lyr_PM25SANTIAGO_2.setVisible(true);lyr_PM25CidadedoMxico_3.setVisible(true);
var layersList = [lyr_GooglecnSatellite_0,lyr_PM25SOPAULO_1,lyr_PM25SANTIAGO_2,lyr_PM25CidadedoMxico_3];
lyr_PM25SOPAULO_1.set('fieldAliases', {'PM2,5': 'PM2,5', });
lyr_PM25SANTIAGO_2.set('fieldAliases', {'PM2,5 POLI': 'PM2,5 POLI', });
lyr_PM25CidadedoMxico_3.set('fieldAliases', {'pm2,5': 'pm2,5', });
lyr_PM25SOPAULO_1.set('fieldImages', {'PM2,5': 'Range', });
lyr_PM25SANTIAGO_2.set('fieldImages', {'PM2,5 POLI': 'Range', });
lyr_PM25CidadedoMxico_3.set('fieldImages', {'pm2,5': 'Range', });
lyr_PM25SOPAULO_1.set('fieldLabels', {'PM2,5': 'no label', });
lyr_PM25SANTIAGO_2.set('fieldLabels', {'PM2,5 POLI': 'no label', });
lyr_PM25CidadedoMxico_3.set('fieldLabels', {'pm2,5': 'no label', });
lyr_PM25CidadedoMxico_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});