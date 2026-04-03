var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format__1 = new ol.format.GeoJSON();
var features__1 = format__1.readFeatures(json__1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__1.addFeatures(features__1);
var lyr__1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__1, 
                style: style__1,
                popuplayertitle: 'ข้อมูลพิกัดที่ชาาร์จรถไฟฟ้า สิงห์บุรี',
                interactive: true,
                title: '<img src="styles/legend/_1.png" /> ข้อมูลพิกัดที่ชาาร์จรถไฟฟ้า สิงห์บุรี'
            });
var format_EV__2 = new ol.format.GeoJSON();
var features_EV__2 = format_EV__2.readFeatures(json_EV__2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_EV__2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_EV__2.addFeatures(features_EV__2);
var lyr_EV__2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_EV__2, 
                style: style_EV__2,
                popuplayertitle: 'พิกัดสถานีชาร์จรถไฟฟ้าEV สิงห์บุรี — _',
                interactive: true,
                title: '<img src="styles/legend/EV__2.png" /> พิกัดสถานีชาร์จรถไฟฟ้าEV สิงห์บุรี — _'
            });

lyr_GoogleSatellite_0.setVisible(true);lyr__1.setVisible(true);lyr_EV__2.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr__1,lyr_EV__2];
lyr__1.set('fieldAliases', {'year': 'year', 'Province': 'Province', 'Amphone': 'Amphone', 'Tumbom': 'Tumbom', 'Item': 'Item', 'Name': 'Name', 'Lat': 'Lat', 'Lon': 'Lon', 'Source': 'Source', });
lyr_EV__2.set('fieldAliases', {'fid': 'fid', 'year': 'year', 'Province': 'Province', 'Amphone': 'Amphone', 'Tumbom': 'Tumbom', 'Item': 'Item', 'Name': 'Name', 'Lat': 'Lat', 'Lon': 'Lon', 'Source': 'Source', });
lyr__1.set('fieldImages', {'year': 'Range', 'Province': 'TextEdit', 'Amphone': 'TextEdit', 'Tumbom': 'TextEdit', 'Item': 'TextEdit', 'Name': 'TextEdit', 'Lat': 'DateTime', 'Lon': 'TextEdit', 'Source': 'TextEdit', });
lyr_EV__2.set('fieldImages', {'fid': '', 'year': '', 'Province': '', 'Amphone': '', 'Tumbom': '', 'Item': '', 'Name': '', 'Lat': '', 'Lon': '', 'Source': '', });
lyr__1.set('fieldLabels', {'year': 'no label', 'Province': 'no label', 'Amphone': 'no label', 'Tumbom': 'no label', 'Item': 'no label', 'Name': 'no label', 'Lat': 'no label', 'Lon': 'no label', 'Source': 'no label', });
lyr_EV__2.set('fieldLabels', {'fid': 'no label', 'year': 'inline label - always visible', 'Province': 'hidden field', 'Amphone': 'inline label - always visible', 'Tumbom': 'inline label - always visible', 'Item': 'no label', 'Name': 'inline label - always visible', 'Lat': 'inline label - always visible', 'Lon': 'inline label - always visible', 'Source': 'no label', });
lyr_EV__2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});