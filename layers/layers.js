ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:4326").setExtent([105.830884, -8.051857, 109.668573, -5.936683]);
var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_JalanProvinsi_1 = new ol.format.GeoJSON();
var features_JalanProvinsi_1 = format_JalanProvinsi_1.readFeatures(json_JalanProvinsi_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_JalanProvinsi_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JalanProvinsi_1.addFeatures(features_JalanProvinsi_1);
var lyr_JalanProvinsi_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JalanProvinsi_1, 
                style: style_JalanProvinsi_1,
                popuplayertitle: 'Jalan Provinsi',
                interactive: true,
                title: '<img src="styles/legend/JalanProvinsi_1.png" /> Jalan Provinsi'
            });
var format_KondisiJalan2025_2 = new ol.format.GeoJSON();
var features_KondisiJalan2025_2 = format_KondisiJalan2025_2.readFeatures(json_KondisiJalan2025_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_KondisiJalan2025_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KondisiJalan2025_2.addFeatures(features_KondisiJalan2025_2);
var lyr_KondisiJalan2025_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KondisiJalan2025_2, 
                style: style_KondisiJalan2025_2,
                popuplayertitle: 'Kondisi Jalan 2025',
                interactive: true,
    title: 'Kondisi Jalan 2025<br />\
    <img src="styles/legend/KondisiJalan2025_2_0.png" /> Baik<br />\
    <img src="styles/legend/KondisiJalan2025_2_1.png" /> Sedang<br />\
    <img src="styles/legend/KondisiJalan2025_2_2.png" /> Rusak Ringan<br />\
    <img src="styles/legend/KondisiJalan2025_2_3.png" /> Rusak Berat<br />\
    <img src="styles/legend/KondisiJalan2025_2_4.png" /> <br />' });
var format_SimpulLokasi_3 = new ol.format.GeoJSON();
var features_SimpulLokasi_3 = format_SimpulLokasi_3.readFeatures(json_SimpulLokasi_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_SimpulLokasi_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SimpulLokasi_3.addFeatures(features_SimpulLokasi_3);
var lyr_SimpulLokasi_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SimpulLokasi_3, 
                style: style_SimpulLokasi_3,
                popuplayertitle: 'Simpul Lokasi',
                interactive: true,
                title: '<img src="styles/legend/SimpulLokasi_3.png" /> Simpul Lokasi'
            });
var format_LokasiPaket2026DBMPR_4 = new ol.format.GeoJSON();
var features_LokasiPaket2026DBMPR_4 = format_LokasiPaket2026DBMPR_4.readFeatures(json_LokasiPaket2026DBMPR_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_LokasiPaket2026DBMPR_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LokasiPaket2026DBMPR_4.addFeatures(features_LokasiPaket2026DBMPR_4);
var lyr_LokasiPaket2026DBMPR_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LokasiPaket2026DBMPR_4, 
                style: style_LokasiPaket2026DBMPR_4,
                popuplayertitle: 'Lokasi Paket 2026 DBMPR',
                interactive: true,
    title: 'Lokasi Paket 2026 DBMPR<br />\
    <img src="styles/legend/LokasiPaket2026DBMPR_4_0.png" /> PELEBARAN JALAN<br />\
    <img src="styles/legend/LokasiPaket2026DBMPR_4_1.png" /> PEMBANGUNAN JALAN<br />\
    <img src="styles/legend/LokasiPaket2026DBMPR_4_2.png" /> PEMELIHARAAN BERKALA JALAN<br />\
    <img src="styles/legend/LokasiPaket2026DBMPR_4_3.png" /> PENGGANTIAN JEMBATAN<br />\
    <img src="styles/legend/LokasiPaket2026DBMPR_4_4.png" /> REHABILITASI JALAN<br />\
    <img src="styles/legend/LokasiPaket2026DBMPR_4_5.png" /> REHABILITASI JEMBATAN<br />\
    <img src="styles/legend/LokasiPaket2026DBMPR_4_6.png" /> REKONSTRUKSI JALAN<br />\
    <img src="styles/legend/LokasiPaket2026DBMPR_4_7.png" /> <br />' });

lyr_GoogleSatellite_0.setVisible(true);lyr_JalanProvinsi_1.setVisible(true);lyr_KondisiJalan2025_2.setVisible(true);lyr_SimpulLokasi_3.setVisible(true);lyr_LokasiPaket2026DBMPR_4.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_JalanProvinsi_1,lyr_KondisiJalan2025_2,lyr_SimpulLokasi_3,lyr_LokasiPaket2026DBMPR_4];
lyr_JalanProvinsi_1.set('fieldAliases', {'fid_1': 'fid_1', 'no ruas_sk': 'no ruas_sk', 'nama jalan': 'nama jalan', 'kabupaten/': 'kabupaten/', 'Panjang': 'Panjang', });
lyr_KondisiJalan2025_2.set('fieldAliases', {'Id': 'Id', 'Kondisi': 'Kondisi', });
lyr_SimpulLokasi_3.set('fieldAliases', {'OID_': 'OID_', 'Name': 'Name', 'FolderPath': 'FolderPath', 'SymbolID': 'SymbolID', 'AltMode': 'AltMode', 'Base': 'Base', 'Snippet': 'Snippet', 'PopupInfo': 'PopupInfo', 'HasLabel': 'HasLabel', 'LabelID': 'LabelID', });
lyr_LokasiPaket2026DBMPR_4.set('fieldAliases', {'NO': 'NO', 'KAB_KOTA': 'KAB_KOTA', 'JENIS_PENA': 'JENIS_PENA', 'NAMA_PAKET': 'NAMA_PAKET', 'no_ruas_sk': 'no_ruas_sk', 'nama_jalan': 'nama_jalan', 'Jenis_Pe_1': 'Jenis_Pe_1', 'No_Jembata': 'No_Jembata', 'Nama_Jemba': 'Nama_Jemba', 'x': 'x', 'y': 'y', 'UPTD': 'UPTD', });
lyr_JalanProvinsi_1.set('fieldImages', {'fid_1': 'TextEdit', 'no ruas_sk': 'TextEdit', 'nama jalan': 'TextEdit', 'kabupaten/': 'TextEdit', 'Panjang': 'TextEdit', });
lyr_KondisiJalan2025_2.set('fieldImages', {'Id': 'Range', 'Kondisi': 'TextEdit', });
lyr_SimpulLokasi_3.set('fieldImages', {'OID_': 'TextEdit', 'Name': 'TextEdit', 'FolderPath': 'TextEdit', 'SymbolID': 'TextEdit', 'AltMode': 'Range', 'Base': 'TextEdit', 'Snippet': 'TextEdit', 'PopupInfo': 'TextEdit', 'HasLabel': 'Range', 'LabelID': 'TextEdit', });
lyr_LokasiPaket2026DBMPR_4.set('fieldImages', {'NO': 'TextEdit', 'KAB_KOTA': 'TextEdit', 'JENIS_PENA': 'TextEdit', 'NAMA_PAKET': 'TextEdit', 'no_ruas_sk': 'TextEdit', 'nama_jalan': 'TextEdit', 'Jenis_Pe_1': 'TextEdit', 'No_Jembata': 'TextEdit', 'Nama_Jemba': 'TextEdit', 'x': 'TextEdit', 'y': 'TextEdit', 'UPTD': 'TextEdit', });
lyr_JalanProvinsi_1.set('fieldLabels', {'fid_1': 'no label', 'no ruas_sk': 'no label', 'nama jalan': 'no label', 'kabupaten/': 'no label', 'Panjang': 'no label', });
lyr_KondisiJalan2025_2.set('fieldLabels', {'Id': 'no label', 'Kondisi': 'no label', });
lyr_SimpulLokasi_3.set('fieldLabels', {'OID_': 'no label', 'Name': 'no label', 'FolderPath': 'no label', 'SymbolID': 'no label', 'AltMode': 'no label', 'Base': 'no label', 'Snippet': 'no label', 'PopupInfo': 'no label', 'HasLabel': 'no label', 'LabelID': 'no label', });
lyr_LokasiPaket2026DBMPR_4.set('fieldLabels', {'NO': 'no label', 'KAB_KOTA': 'no label', 'JENIS_PENA': 'inline label - always visible', 'NAMA_PAKET': 'no label', 'no_ruas_sk': 'no label', 'nama_jalan': 'no label', 'Jenis_Pe_1': 'no label', 'No_Jembata': 'no label', 'Nama_Jemba': 'no label', 'x': 'no label', 'y': 'no label', 'UPTD': 'no label', });
lyr_LokasiPaket2026DBMPR_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});