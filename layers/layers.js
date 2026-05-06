var wms_layers = [];

var format_cugrounds_0 = new ol.format.GeoJSON();
var features_cugrounds_0 = format_cugrounds_0.readFeatures(json_cugrounds_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_cugrounds_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_cugrounds_0.addFeatures(features_cugrounds_0);
var lyr_cugrounds_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_cugrounds_0, 
                style: style_cugrounds_0,
                popuplayertitle: 'cu grounds',
                interactive: true,
                title: '<img src="styles/legend/cugrounds_0.png" /> cu grounds'
            });
var format_reservedparkingarea_1 = new ol.format.GeoJSON();
var features_reservedparkingarea_1 = format_reservedparkingarea_1.readFeatures(json_reservedparkingarea_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_reservedparkingarea_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_reservedparkingarea_1.addFeatures(features_reservedparkingarea_1);
var lyr_reservedparkingarea_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_reservedparkingarea_1, 
                style: style_reservedparkingarea_1,
                popuplayertitle: 'reserved parking area',
                interactive: true,
                title: '<img src="styles/legend/reservedparkingarea_1.png" /> reserved parking area'
            });
var format_building_2 = new ol.format.GeoJSON();
var features_building_2 = format_building_2.readFeatures(json_building_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_building_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_building_2.addFeatures(features_building_2);
var lyr_building_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_building_2, 
                style: style_building_2,
                popuplayertitle: 'building',
                interactive: true,
                title: '<img src="styles/legend/building_2.png" /> building'
            });
var format_mainroads_3 = new ol.format.GeoJSON();
var features_mainroads_3 = format_mainroads_3.readFeatures(json_mainroads_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_mainroads_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_mainroads_3.addFeatures(features_mainroads_3);
var lyr_mainroads_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_mainroads_3, 
                style: style_mainroads_3,
                popuplayertitle: 'main roads ',
                interactive: true,
                title: '<img src="styles/legend/mainroads_3.png" /> main roads '
            });
var format_Minorroads_4 = new ol.format.GeoJSON();
var features_Minorroads_4 = format_Minorroads_4.readFeatures(json_Minorroads_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Minorroads_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Minorroads_4.addFeatures(features_Minorroads_4);
var lyr_Minorroads_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Minorroads_4, 
                style: style_Minorroads_4,
                popuplayertitle: 'Minor roads',
                interactive: true,
                title: '<img src="styles/legend/Minorroads_4.png" /> Minor roads'
            });
var format_Mainparkingarea_5 = new ol.format.GeoJSON();
var features_Mainparkingarea_5 = format_Mainparkingarea_5.readFeatures(json_Mainparkingarea_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Mainparkingarea_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Mainparkingarea_5.addFeatures(features_Mainparkingarea_5);
var lyr_Mainparkingarea_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Mainparkingarea_5, 
                style: style_Mainparkingarea_5,
                popuplayertitle: 'Main parking area',
                interactive: true,
                title: '<img src="styles/legend/Mainparkingarea_5.png" /> Main parking area'
            });
var format_GraduationVenue_6 = new ol.format.GeoJSON();
var features_GraduationVenue_6 = format_GraduationVenue_6.readFeatures(json_GraduationVenue_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_GraduationVenue_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_GraduationVenue_6.addFeatures(features_GraduationVenue_6);
var lyr_GraduationVenue_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_GraduationVenue_6, 
                style: style_GraduationVenue_6,
                popuplayertitle: 'Graduation Venue',
                interactive: true,
                title: '<img src="styles/legend/GraduationVenue_6.png" /> Graduation Venue'
            });
var format_points_7 = new ol.format.GeoJSON();
var features_points_7 = format_points_7.readFeatures(json_points_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_points_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_points_7.addFeatures(features_points_7);
var lyr_points_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_points_7, 
                style: style_points_7,
                popuplayertitle: 'points',
                interactive: true,
                title: '<img src="styles/legend/points_7.png" /> points'
            });

lyr_cugrounds_0.setVisible(true);lyr_reservedparkingarea_1.setVisible(true);lyr_building_2.setVisible(true);lyr_mainroads_3.setVisible(true);lyr_Minorroads_4.setVisible(true);lyr_Mainparkingarea_5.setVisible(true);lyr_GraduationVenue_6.setVisible(true);lyr_points_7.setVisible(true);
var layersList = [lyr_cugrounds_0,lyr_reservedparkingarea_1,lyr_building_2,lyr_mainroads_3,lyr_Minorroads_4,lyr_Mainparkingarea_5,lyr_GraduationVenue_6,lyr_points_7];
lyr_cugrounds_0.set('fieldAliases', {'id': 'id', });
lyr_reservedparkingarea_1.set('fieldAliases', {'id': 'id', });
lyr_building_2.set('fieldAliases', {'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'building': 'building', 'tower_type': 'tower_type', 'man_made': 'man_made', 'amenity': 'amenity', 'tourism': 'tourism', });
lyr_mainroads_3.set('fieldAliases', {'id': 'id', });
lyr_Minorroads_4.set('fieldAliases', {'id': 'id', });
lyr_Mainparkingarea_5.set('fieldAliases', {'fid': 'fid', 'id': 'id', });
lyr_GraduationVenue_6.set('fieldAliases', {'id': 'id', 'ddd': 'ddd', });
lyr_points_7.set('fieldAliases', {'id': 'id', });
lyr_cugrounds_0.set('fieldImages', {'id': 'TextEdit', });
lyr_reservedparkingarea_1.set('fieldImages', {'id': 'TextEdit', });
lyr_building_2.set('fieldImages', {'full_id': 'TextEdit', 'osm_id': 'TextEdit', 'osm_type': 'TextEdit', 'building': 'TextEdit', 'tower_type': 'TextEdit', 'man_made': 'TextEdit', 'amenity': 'TextEdit', 'tourism': 'TextEdit', });
lyr_mainroads_3.set('fieldImages', {'id': 'TextEdit', });
lyr_Minorroads_4.set('fieldImages', {'id': 'TextEdit', });
lyr_Mainparkingarea_5.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', });
lyr_GraduationVenue_6.set('fieldImages', {'id': '', 'ddd': '', });
lyr_points_7.set('fieldImages', {'id': 'TextEdit', });
lyr_cugrounds_0.set('fieldLabels', {'id': 'no label', });
lyr_reservedparkingarea_1.set('fieldLabels', {'id': 'no label', });
lyr_building_2.set('fieldLabels', {'full_id': 'header label - visible with data', 'osm_id': 'no label', 'osm_type': 'no label', 'building': 'no label', 'tower_type': 'no label', 'man_made': 'no label', 'amenity': 'no label', 'tourism': 'no label', });
lyr_mainroads_3.set('fieldLabels', {'id': 'no label', });
lyr_Minorroads_4.set('fieldLabels', {'id': 'no label', });
lyr_Mainparkingarea_5.set('fieldLabels', {'fid': 'no label', 'id': 'no label', });
lyr_GraduationVenue_6.set('fieldLabels', {'id': 'no label', 'ddd': 'no label', });
lyr_points_7.set('fieldLabels', {'id': 'no label', });
lyr_points_7.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});