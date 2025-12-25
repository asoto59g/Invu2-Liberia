var wms_layers = [];


        var lyr_googlesatellitehybrid_0 = new ol.layer.Tile({
            'title': 'google satellite hybrid',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });
var lyr_Calle13A662025orthophoto_1 = new ol.layer.Image({
        opacity: 1,
        
    title: 'Calle-13A-6-6-2025-orthophoto<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/Calle13A662025orthophoto_1.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [-9510843.257595, 1190728.170274, -9510216.778092, 1191516.610134]
        })
    });

lyr_googlesatellitehybrid_0.setVisible(true);lyr_Calle13A662025orthophoto_1.setVisible(true);
var layersList = [lyr_googlesatellitehybrid_0,lyr_Calle13A662025orthophoto_1];
