var wms_layers = [];


        var lyr_DarkMatter_0 = new ol.layer.Tile({
            'title': 'Dark Matter',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://cartodb.com/basemaps/">Map tiles by CartoDB, under CC BY 3.0. Data by OpenStreetMap, under ODbL.</a>',
                url: 'https://a.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}.png'
            })
        });
var format_administrasi_padang_1 = new ol.format.GeoJSON();
var features_administrasi_padang_1 = format_administrasi_padang_1.readFeatures(json_administrasi_padang_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_administrasi_padang_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_administrasi_padang_1.addFeatures(features_administrasi_padang_1);
var lyr_administrasi_padang_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_administrasi_padang_1, 
                style: style_administrasi_padang_1,
                popuplayertitle: 'administrasi_padang',
                interactive: false,
                title: '<img src="styles/legend/administrasi_padang_1.png" /> administrasi_padang'
            });
var format_keterjangkauan_sampah_2 = new ol.format.GeoJSON();
var features_keterjangkauan_sampah_2 = format_keterjangkauan_sampah_2.readFeatures(json_keterjangkauan_sampah_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_keterjangkauan_sampah_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_keterjangkauan_sampah_2.addFeatures(features_keterjangkauan_sampah_2);
var lyr_keterjangkauan_sampah_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_keterjangkauan_sampah_2, 
                style: style_keterjangkauan_sampah_2,
                popuplayertitle: 'keterjangkauan_sampah',
                interactive: false,
    title: 'keterjangkauan_sampah<br />\
    <img src="styles/legend/keterjangkauan_sampah_2_0.png" /> Cukup dekat<br />\
    <img src="styles/legend/keterjangkauan_sampah_2_1.png" /> Masih terjangkau<br />\
    <img src="styles/legend/keterjangkauan_sampah_2_2.png" /> Sangat dekat<br />' });
var format_buffer_spatial_join_3 = new ol.format.GeoJSON();
var features_buffer_spatial_join_3 = format_buffer_spatial_join_3.readFeatures(json_buffer_spatial_join_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_buffer_spatial_join_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_buffer_spatial_join_3.addFeatures(features_buffer_spatial_join_3);
var lyr_buffer_spatial_join_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_buffer_spatial_join_3, 
                style: style_buffer_spatial_join_3,
                popuplayertitle: 'buffer_spatial_join',
                interactive: true,
    title: 'buffer_spatial_join<br />\
    <img src="styles/legend/buffer_spatial_join_3_0.png" /> 100.00000000000<br />\
    <img src="styles/legend/buffer_spatial_join_3_1.png" /> 250.00000000000<br />\
    <img src="styles/legend/buffer_spatial_join_3_2.png" /> 500.00000000000<br />' });
var format_jaringan_jalan_4 = new ol.format.GeoJSON();
var features_jaringan_jalan_4 = format_jaringan_jalan_4.readFeatures(json_jaringan_jalan_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_jaringan_jalan_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_jaringan_jalan_4.addFeatures(features_jaringan_jalan_4);
var lyr_jaringan_jalan_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_jaringan_jalan_4, 
                style: style_jaringan_jalan_4,
                popuplayertitle: 'jaringan_jalan',
                interactive: false,
    title: 'jaringan_jalan<br />\
    <img src="styles/legend/jaringan_jalan_4_0.png" /> Jalan Arteri<br />\
    <img src="styles/legend/jaringan_jalan_4_1.png" /> Jalan Lain<br />\
    <img src="styles/legend/jaringan_jalan_4_2.png" /> Jalan Lokal<br />\
    <img src="styles/legend/jaringan_jalan_4_3.png" /> Jalan Setapak<br />' });
var format_TPSTotal_Estimasi_5 = new ol.format.GeoJSON();
var features_TPSTotal_Estimasi_5 = format_TPSTotal_Estimasi_5.readFeatures(json_TPSTotal_Estimasi_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_TPSTotal_Estimasi_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_TPSTotal_Estimasi_5.addFeatures(features_TPSTotal_Estimasi_5);
var lyr_TPSTotal_Estimasi_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_TPSTotal_Estimasi_5, 
                style: style_TPSTotal_Estimasi_5,
                popuplayertitle: 'TPS-Total_Estimasi',
                interactive: false,
                title: '<img src="styles/legend/TPSTotal_Estimasi_5.png" /> TPS-Total_Estimasi'
            });
var format_TPS_Jenis_6 = new ol.format.GeoJSON();
var features_TPS_Jenis_6 = format_TPS_Jenis_6.readFeatures(json_TPS_Jenis_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_TPS_Jenis_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_TPS_Jenis_6.addFeatures(features_TPS_Jenis_6);
var lyr_TPS_Jenis_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_TPS_Jenis_6, 
                style: style_TPS_Jenis_6,
                popuplayertitle: 'TPS_Jenis',
                interactive: true,
    title: 'TPS_Jenis<br />\
    <img src="styles/legend/TPS_Jenis_6_0.png" /> PEMUKIMAN MASYARAKAT<br />\
    <img src="styles/legend/TPS_Jenis_6_1.png" /> TERSEDIA JAM 16:00 - 05:00 WIB<br />\
    <img src="styles/legend/TPS_Jenis_6_2.png" /> WAJIB RETRIBUSI<br />' });

lyr_DarkMatter_0.setVisible(true);lyr_administrasi_padang_1.setVisible(true);lyr_keterjangkauan_sampah_2.setVisible(true);lyr_buffer_spatial_join_3.setVisible(true);lyr_jaringan_jalan_4.setVisible(true);lyr_TPSTotal_Estimasi_5.setVisible(true);lyr_TPS_Jenis_6.setVisible(true);
var layersList = [lyr_DarkMatter_0,lyr_administrasi_padang_1,lyr_keterjangkauan_sampah_2,lyr_buffer_spatial_join_3,lyr_jaringan_jalan_4,lyr_TPSTotal_Estimasi_5,lyr_TPS_Jenis_6];
lyr_administrasi_padang_1.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'KDPPUM': 'KDPPUM', 'NAMOBJ': 'NAMOBJ', 'REMARK': 'REMARK', 'KDPBPS': 'KDPBPS', 'FCODE': 'FCODE', 'LUASWH': 'LUASWH', 'UUPP': 'UUPP', 'SRS_ID': 'SRS_ID', 'LCODE': 'LCODE', 'METADATA': 'METADATA', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDBBPS': 'KDBBPS', 'KDBPUM': 'KDBPUM', 'WADMKD': 'WADMKD', 'WIADKD': 'WIADKD', 'WADMKC': 'WADMKC', 'WIADKC': 'WIADKC', 'WADMKK': 'WADMKK', 'WIADKK': 'WIADKK', 'WADMPR': 'WADMPR', 'WIADPR': 'WIADPR', 'TIPADM': 'TIPADM', 'SHAPE_Leng': 'SHAPE_Leng', 'Shape_Le_1': 'Shape_Le_1', 'Shape_Area': 'Shape_Area', });
lyr_keterjangkauan_sampah_2.set('fieldAliases', {'OBJECTID_1': 'OBJECTID_1', 'Join_Count': 'Join_Count', 'TARGET_FID': 'TARGET_FID', 'OBJECTID': 'OBJECTID', 'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'SRS_ID': 'SRS_ID', 'LCODE': 'LCODE', 'METADATA': 'METADATA', 'SHAPE_Leng': 'SHAPE_Leng', 'Shape_Le_1': 'Shape_Le_1', 'Luas': 'Luas', 'Total_Est': 'Total_Est', 'Name': 'Name', 'descriptio': 'descriptio', 'F12': 'F12', 'LATTITUDE': 'LATTITUDE', 'LONGITUDE': 'LONGITUDE', 'KECAMATAN': 'KECAMATAN', 'NO': 'NO', 'TITIK_PENE': 'TITIK_PENE', 'JUMLAH_KON': 'JUMLAH_KON', 'KETERANGAN': 'KETERANGAN', 'STATUS': 'STATUS', 'gx_media_l': 'gx_media_l', 'JUMLAH_K_1': 'JUMLAH_K_1', 'TITIK_PE_1': 'TITIK_PE_1', 'BUFF_DIST': 'BUFF_DIST', 'ORIG_FID': 'ORIG_FID', 'Shape_Area': 'Shape_Area', 'Shape_Le_2': 'Shape_Le_2', 'Shape_Ar_1': 'Shape_Ar_1', 'keterjangk': 'Keterjangkauan', });
lyr_buffer_spatial_join_3.set('fieldAliases', {'Join_Count': 'Join_Count', 'TARGET_FID': 'TARGET_FID', 'OBJECTID': 'OBJECTID', 'Name': 'Nama TPS', 'LATTITUDE': 'Lattitude', 'LONGITUDE': 'Langitude', 'KECAMATAN': 'Kecamatan', 'KETERANGAN': 'KETERANGAN', 'STATUS': 'Status', 'BUFF_DIST': 'Jarak Keterjangkauan', 'OBJECTID_2': 'OBJECTID_2', 'NAMOBJ': 'NAMOBJ', 'REMARK': 'REMARK', 'Luas': 'Luas', 'Total_Est': 'Total Estimasi Popolasi yang Terlayani', 'Shape_Le_3': 'Shape_Le_3', 'Shape_Ar_1': 'Shape_Ar_1', });
lyr_jaringan_jalan_4.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMRJL': 'NAMRJL', 'KONRJL': 'KONRJL', 'MATRJL': 'MATRJL', 'FGSRJL': 'FGSRJL', 'UTKRJL': 'UTKRJL', 'TOLRJL': 'TOLRJL', 'WLYRJL': 'WLYRJL', 'AUTRJL': 'AUTRJL', 'KLSRJL': 'KLSRJL', 'SPCRJL': 'SPCRJL', 'JPARJL': 'JPARJL', 'ARHRJL': 'ARHRJL', 'STARJL': 'STARJL', 'KLLRJL': 'KLLRJL', 'MEDRJL': 'MEDRJL', 'LOCRJL': 'LOCRJL', 'JARRJL': 'JARRJL', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'SRS_ID': 'SRS_ID', 'LCODE': 'LCODE', 'METADATA': 'METADATA', 'SHAPE_Leng': 'SHAPE_Leng', 'Shape_Le_1': 'Shape_Le_1', });
lyr_TPSTotal_Estimasi_5.set('fieldAliases', {'OBJECTID_1': 'OBJECTID_1', 'Join_Count': 'Join_Count', 'TARGET_FID': 'TARGET_FID', 'Name': 'Name', 'descriptio': 'descriptio', 'F12': 'F12', 'LATTITUDE': 'LATTITUDE', 'LONGITUDE': 'LONGITUDE', 'KECAMATAN': 'KECAMATAN', 'NO': 'NO', 'TITIK_PENE': 'TITIK_PENE', 'JUMLAH_KON': 'JUMLAH_KON', 'KETERANGAN': 'KETERANGAN', 'STATUS': 'STATUS', 'gx_media_l': 'gx_media_l', 'JUMLAH_K_1': 'JUMLAH_K_1', 'TITIK_PE_1': 'TITIK_PE_1', 'OBJECTID': 'OBJECTID', 'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'SRS_ID': 'SRS_ID', 'LCODE': 'LCODE', 'METADATA': 'METADATA', 'SHAPE_Leng': 'SHAPE_Leng', 'Shape_Le_1': 'Shape_Le_1', 'Luas': 'Luas', 'Total_Est': 'Total_Est', });
lyr_TPS_Jenis_6.set('fieldAliases', {'OBJECTID_1': 'OBJECTID_1', 'Join_Count': 'Join_Count', 'TARGET_FID': 'TARGET_FID', 'Name': 'Nama TPS', 'descriptio': 'descriptio', 'F12': 'F12', 'LATTITUDE': 'LATTITUDE', 'LONGITUDE': 'LONGITUDE', 'KECAMATAN': 'KECAMATAN', 'NO': 'NO', 'TITIK_PENE': 'TITIK_PENE', 'JUMLAH_KON': 'JUMLAH_KON', 'KETERANGAN': 'Jenis Kontainer ', 'STATUS': 'STATUS', 'gx_media_l': 'gx_media_l', 'JUMLAH_K_1': 'JUMLAH_K_1', 'TITIK_PE_1': 'TITIK_PE_1', 'OBJECTID': 'OBJECTID', 'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'SRS_ID': 'SRS_ID', 'LCODE': 'LCODE', 'METADATA': 'METADATA', 'SHAPE_Leng': 'SHAPE_Leng', 'Shape_Le_1': 'Shape_Le_1', 'Luas': 'Luas', 'Total_Est': 'Total_Est', });
lyr_administrasi_padang_1.set('fieldImages', {'OBJECTID': 'TextEdit', 'KDPPUM': 'TextEdit', 'NAMOBJ': 'TextEdit', 'REMARK': 'TextEdit', 'KDPBPS': 'TextEdit', 'FCODE': 'TextEdit', 'LUASWH': 'TextEdit', 'UUPP': 'TextEdit', 'SRS_ID': 'TextEdit', 'LCODE': 'TextEdit', 'METADATA': 'TextEdit', 'KDEBPS': 'TextEdit', 'KDEPUM': 'TextEdit', 'KDCBPS': 'TextEdit', 'KDCPUM': 'TextEdit', 'KDBBPS': 'TextEdit', 'KDBPUM': 'TextEdit', 'WADMKD': 'TextEdit', 'WIADKD': 'TextEdit', 'WADMKC': 'TextEdit', 'WIADKC': 'TextEdit', 'WADMKK': 'TextEdit', 'WIADKK': 'TextEdit', 'WADMPR': 'TextEdit', 'WIADPR': 'TextEdit', 'TIPADM': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'Shape_Le_1': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_keterjangkauan_sampah_2.set('fieldImages', {'OBJECTID_1': 'Hidden', 'Join_Count': 'Hidden', 'TARGET_FID': 'Hidden', 'OBJECTID': 'Hidden', 'NAMOBJ': 'Hidden', 'FCODE': 'Hidden', 'REMARK': 'Hidden', 'SRS_ID': 'Hidden', 'LCODE': 'Hidden', 'METADATA': 'Hidden', 'SHAPE_Leng': 'Hidden', 'Shape_Le_1': 'Hidden', 'Luas': 'Hidden', 'Total_Est': 'Hidden', 'Name': 'Hidden', 'descriptio': 'Hidden', 'F12': 'Hidden', 'LATTITUDE': 'Hidden', 'LONGITUDE': 'Hidden', 'KECAMATAN': 'Hidden', 'NO': 'Hidden', 'TITIK_PENE': 'Hidden', 'JUMLAH_KON': 'Hidden', 'KETERANGAN': 'Hidden', 'STATUS': 'Hidden', 'gx_media_l': 'Hidden', 'JUMLAH_K_1': 'Hidden', 'TITIK_PE_1': 'Hidden', 'BUFF_DIST': 'Hidden', 'ORIG_FID': 'Hidden', 'Shape_Area': 'Hidden', 'Shape_Le_2': 'Hidden', 'Shape_Ar_1': 'Hidden', 'keterjangk': 'TextEdit', });
lyr_buffer_spatial_join_3.set('fieldImages', {'Join_Count': 'Hidden', 'TARGET_FID': 'Hidden', 'OBJECTID': 'Hidden', 'Name': 'TextEdit', 'LATTITUDE': 'TextEdit', 'LONGITUDE': 'TextEdit', 'KECAMATAN': 'TextEdit', 'KETERANGAN': 'TextEdit', 'STATUS': 'TextEdit', 'BUFF_DIST': 'TextEdit', 'OBJECTID_2': 'TextEdit', 'NAMOBJ': 'TextEdit', 'REMARK': 'Hidden', 'Luas': 'Hidden', 'Total_Est': 'TextEdit', 'Shape_Le_3': 'Hidden', 'Shape_Ar_1': 'Hidden', });
lyr_jaringan_jalan_4.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAMRJL': 'TextEdit', 'KONRJL': 'TextEdit', 'MATRJL': 'TextEdit', 'FGSRJL': 'TextEdit', 'UTKRJL': 'TextEdit', 'TOLRJL': 'TextEdit', 'WLYRJL': 'TextEdit', 'AUTRJL': 'TextEdit', 'KLSRJL': 'TextEdit', 'SPCRJL': 'TextEdit', 'JPARJL': 'TextEdit', 'ARHRJL': 'TextEdit', 'STARJL': 'TextEdit', 'KLLRJL': 'TextEdit', 'MEDRJL': 'TextEdit', 'LOCRJL': 'TextEdit', 'JARRJL': 'TextEdit', 'FCODE': 'TextEdit', 'REMARK': 'TextEdit', 'SRS_ID': 'TextEdit', 'LCODE': 'TextEdit', 'METADATA': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'Shape_Le_1': 'TextEdit', });
lyr_TPSTotal_Estimasi_5.set('fieldImages', {'OBJECTID_1': 'TextEdit', 'Join_Count': 'TextEdit', 'TARGET_FID': 'TextEdit', 'Name': 'TextEdit', 'descriptio': 'TextEdit', 'F12': 'TextEdit', 'LATTITUDE': 'TextEdit', 'LONGITUDE': 'TextEdit', 'KECAMATAN': 'TextEdit', 'NO': 'TextEdit', 'TITIK_PENE': 'TextEdit', 'JUMLAH_KON': 'TextEdit', 'KETERANGAN': 'TextEdit', 'STATUS': 'TextEdit', 'gx_media_l': 'TextEdit', 'JUMLAH_K_1': 'TextEdit', 'TITIK_PE_1': 'TextEdit', 'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'FCODE': 'TextEdit', 'REMARK': 'TextEdit', 'SRS_ID': 'TextEdit', 'LCODE': 'TextEdit', 'METADATA': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'Shape_Le_1': 'TextEdit', 'Luas': 'TextEdit', 'Total_Est': 'TextEdit', });
lyr_TPS_Jenis_6.set('fieldImages', {'OBJECTID_1': 'Hidden', 'Join_Count': 'Hidden', 'TARGET_FID': 'Hidden', 'Name': 'TextEdit', 'descriptio': 'Hidden', 'F12': 'Hidden', 'LATTITUDE': 'Hidden', 'LONGITUDE': 'Hidden', 'KECAMATAN': 'Hidden', 'NO': 'Hidden', 'TITIK_PENE': 'Hidden', 'JUMLAH_KON': 'Hidden', 'KETERANGAN': 'TextEdit', 'STATUS': 'Hidden', 'gx_media_l': 'Hidden', 'JUMLAH_K_1': 'Hidden', 'TITIK_PE_1': 'Hidden', 'OBJECTID': 'Hidden', 'NAMOBJ': 'Hidden', 'FCODE': 'Hidden', 'REMARK': 'Hidden', 'SRS_ID': 'Hidden', 'LCODE': 'Hidden', 'METADATA': 'Hidden', 'SHAPE_Leng': 'Hidden', 'Shape_Le_1': 'Hidden', 'Luas': 'Hidden', 'Total_Est': 'Hidden', });
lyr_administrasi_padang_1.set('fieldLabels', {'OBJECTID': 'no label', 'KDPPUM': 'no label', 'NAMOBJ': 'no label', 'REMARK': 'no label', 'KDPBPS': 'no label', 'FCODE': 'no label', 'LUASWH': 'no label', 'UUPP': 'no label', 'SRS_ID': 'no label', 'LCODE': 'no label', 'METADATA': 'no label', 'KDEBPS': 'no label', 'KDEPUM': 'no label', 'KDCBPS': 'no label', 'KDCPUM': 'no label', 'KDBBPS': 'no label', 'KDBPUM': 'no label', 'WADMKD': 'no label', 'WIADKD': 'no label', 'WADMKC': 'no label', 'WIADKC': 'no label', 'WADMKK': 'no label', 'WIADKK': 'no label', 'WADMPR': 'no label', 'WIADPR': 'no label', 'TIPADM': 'no label', 'SHAPE_Leng': 'no label', 'Shape_Le_1': 'no label', 'Shape_Area': 'no label', });
lyr_keterjangkauan_sampah_2.set('fieldLabels', {'keterjangk': 'no label', });
lyr_buffer_spatial_join_3.set('fieldLabels', {'Name': 'inline label - always visible', 'LATTITUDE': 'inline label - always visible', 'LONGITUDE': 'inline label - always visible', 'KECAMATAN': 'inline label - always visible', 'KETERANGAN': 'inline label - always visible', 'STATUS': 'inline label - always visible', 'BUFF_DIST': 'inline label - always visible', 'OBJECTID_2': 'inline label - always visible', 'NAMOBJ': 'inline label - always visible', 'Total_Est': 'inline label - always visible', });
lyr_jaringan_jalan_4.set('fieldLabels', {'OBJECTID': 'header label - visible with data', 'NAMRJL': 'no label', 'KONRJL': 'no label', 'MATRJL': 'no label', 'FGSRJL': 'no label', 'UTKRJL': 'no label', 'TOLRJL': 'no label', 'WLYRJL': 'no label', 'AUTRJL': 'no label', 'KLSRJL': 'no label', 'SPCRJL': 'no label', 'JPARJL': 'no label', 'ARHRJL': 'no label', 'STARJL': 'no label', 'KLLRJL': 'no label', 'MEDRJL': 'no label', 'LOCRJL': 'no label', 'JARRJL': 'no label', 'FCODE': 'no label', 'REMARK': 'no label', 'SRS_ID': 'no label', 'LCODE': 'no label', 'METADATA': 'no label', 'SHAPE_Leng': 'no label', 'Shape_Le_1': 'no label', });
lyr_TPSTotal_Estimasi_5.set('fieldLabels', {'OBJECTID_1': 'no label', 'Join_Count': 'no label', 'TARGET_FID': 'no label', 'Name': 'no label', 'descriptio': 'no label', 'F12': 'no label', 'LATTITUDE': 'no label', 'LONGITUDE': 'no label', 'KECAMATAN': 'no label', 'NO': 'no label', 'TITIK_PENE': 'no label', 'JUMLAH_KON': 'no label', 'KETERANGAN': 'no label', 'STATUS': 'no label', 'gx_media_l': 'no label', 'JUMLAH_K_1': 'no label', 'TITIK_PE_1': 'no label', 'OBJECTID': 'no label', 'NAMOBJ': 'no label', 'FCODE': 'no label', 'REMARK': 'no label', 'SRS_ID': 'no label', 'LCODE': 'no label', 'METADATA': 'no label', 'SHAPE_Leng': 'no label', 'Shape_Le_1': 'no label', 'Luas': 'no label', 'Total_Est': 'no label', });
lyr_TPS_Jenis_6.set('fieldLabels', {'Name': 'inline label - always visible', 'KETERANGAN': 'inline label - always visible', });
lyr_TPS_Jenis_6.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});