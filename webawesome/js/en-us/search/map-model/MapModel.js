
async function websocketMapModel(success) {
  window.eventBus.onopen = function () {

    window.eventBus.registerHandler('websocketMapModel', function (error, message) {
      var json = JSON.parse(message['body']);
      var entityShortId = json['id'];
      var solrIds = json['solrIds'];
      var empty = json['empty'];
      var numFound = parseInt(json['numFound']);
      var numPATCH = parseInt(json['numPATCH']);
      var percent = Math.floor( numPATCH / numFound * 100 ) + '%';
      var $box = document.createElement('div');
      $box.setAttribute('class', 'w3-quarter box-' + entityShortId + ' ');
      $box.setAttribute('id', 'box-' + entityShortId);
      $box.setAttribute('data-numPATCH', numPATCH);
      var $margin = document.createElement('div');
      $margin.setAttribute('class', 'w3-margin ');
      $margin.setAttribute('id', 'margin-' + entityShortId);
      var $card = document.createElement('div');
      $card.setAttribute('class', 'w3-card w3-white ');
      $card.setAttribute('id', 'card-' + entityShortId);
      var $header = document.createElement('div');
      $header.setAttribute('class', 'w3-container fa- ');
      $header.setAttribute('id', 'header-' + entityShortId);
      var iTemplate = document.createElement('template');
      iTemplate.innerHTML = '<i class="' + window.FONTAWESOME_STYLE + '  fa-map-location-dot"></i>';
      var $i = iTemplate.content;
      var $headerSpan = document.createElement('span');
      $headerSpan.setAttribute('class', '');
      $headerSpan.textContent = 'modify map models in ' + json.timeRemaining;
      var $x = document.createElement('span');
      $x.setAttribute('class', 'w3-button w3-display-topright ');
      $x.setAttribute('onclick', 'document.querySelector("#card-' + entityShortId + '");');
      $x.classList.add("display-none");
      $x.setAttribute('id', 'x-' + entityShortId);
      var $body = document.createElement('div');
      $body.setAttribute('class', 'w3-container w3-padding ');
      $body.setAttribute('id', 'text-' + entityShortId);
      var $bar = document.createElement('div');
      $bar.setAttribute('class', 'w3-light-gray ');
      $bar.setAttribute('id', 'bar-' + entityShortId);
      var $progress = document.createElement('div');
      $progress.setAttribute('class', 'w3- ');
      $progress.setAttribute('style', 'height: 24px; width: ' + percent + '; ');
      $progress.setAttribute('id', 'progress-' + entityShortId);
      $progress.textContent = numPATCH + '/' + numFound;
      $card.append($header);
      $header.append($i);
      $header.append($headerSpan);
      $header.append($x);
      $body.append($bar);
      $bar.append($progress);
      $card.append($body);
      $box.append($margin);
      $margin.append($card);
      if(numPATCH < numFound) {
        var $old_box = document.querySelector('.box-' + entityShortId);
      } else {
        document.querySelector('.box-' + entityShortId)?.remove();
      }
      if(entityShortId) {
        if(success)
          success(json);
      }
    });
  }
}
async function websocketMapModelInner(apiRequest) {
  var entityShortId = apiRequest['id'];
  var classes = apiRequest['classes'];
  var vars = apiRequest['vars'];
  var empty = apiRequest['empty'];

  if(entityShortId != null && vars.length > 0) {
    var queryParams = "?" + Array.from(document.querySelectorAll(".pageSearchVal")).filter(elem => elem.textContent.length > 0).map(elem => elem.textContent).join("&");
    var uri = location.pathname + queryParams;
    fetch(uri).then(async (response) => {
      const text = await response.text();
      var $response = new DOMParser().parseFromString(text, 'text/html');


      window.result = JSON.parse($response.querySelector('.pageForm .result')?.value);
      window.listMapModelPage = JSON.parse($response.querySelector('.pageForm .listMapModel')?.value);
      jsWebsocketMapModel(entityShortId, vars, $response);


      await pageGraphMapModel();
    });
  }
}

async function pageGraphMapModel() {
  var r = document.querySelector('.pageForm .pageResponse')?.value;
  if(r) {
    var json = JSON.parse(r);
    if(json['facetCounts']) {
      var facetCounts = json.facetCounts;
      if(facetCounts['facetPivot'] && facetCounts['facetRanges']) {
        var numPivots = json.responseHeader.params['facet.pivot'].split(',').length;
        var range = facetCounts.facetRanges.ranges[Object.keys(facetCounts.facetRanges.ranges)[0]];
        var rangeName;
        var rangeVar;
        var rangeVarFq;
        var rangeCounts;
        var rangeVals;
        if(range) {
          rangeName = range.name;
          rangeVar = rangeName.substring(0, rangeName.indexOf('_'));
          rangeVarFq = window.varsFq[rangeVar];
          rangeCounts = range.counts;
          rangeVals = Object.keys(rangeCounts).map(key => key);
        }
        var pivot1Name = Object.keys(facetCounts.facetPivot.pivotMap)[0];
        var pivot1VarIndexed = pivot1Name;
        if(pivot1VarIndexed.includes(','))
          pivot1VarIndexed = pivot1VarIndexed.substring(0, pivot1VarIndexed.indexOf(','));
        var pivot1VarObj = Object.values(window.varsFq).filter(o => o.varIndexed === pivot1VarIndexed)[0];
        var pivot1VarFq = pivot1VarObj ? pivot1VarObj.var : 'classSimpleName';
        var pivot1Map = facetCounts.facetPivot.pivotMap[pivot1Name].pivotMap;
        var pivot1Vals = Object.keys(pivot1Map);
        var data = [];
        var layout = {};
        if(range) {
          layout['title'] = 'map models';
          layout['xaxis'] = {
            title: rangeVarFq.displayName
          }
          if(pivot1Vals.length > 0 && pivot1Map[pivot1Vals[0]].pivotMap && Object.keys(pivot1Map[pivot1Vals[0]].pivotMap).length > 0) {
            var pivot2VarIndexed = pivot1Map[pivot1Vals[0]].pivotMap[Object.keys(pivot1Map[pivot1Vals[0]].pivotMap)[0]].field;
            var pivot2VarObj = Object.values(window.varsFq).filter(o => o.varIndexed === pivot2VarIndexed)[0];
            var pivot2VarFq = pivot2VarObj ? pivot2VarObj.var : 'classSimpleName';
            layout['yaxis'] = {
              title: pivot2VarObj.displayName
            }
            pivot1Vals.forEach((pivot1Val) => {
              var pivot1 = pivot1Map[pivot1Val];
              var pivot1Counts = pivot1.ranges[rangeName].counts;
              var pivot2Map = pivot1.pivotMap;
              var trace = {};
              var facetField;
              trace['showlegend'] = true;
              trace['mode'] = 'lines+markers';
              trace['name'] = pivot1Val;
              trace['x'] = Object.keys(pivot1Counts).map(key => key);
              if(pivot2Map) {
                var xs = [];
                var ys = [];
                var pivot2Vals = Object.keys(pivot2Map);
                pivot2Vals.forEach((pivot2Val) => {
                  var pivot2 = pivot2Map[pivot2Val];
                  var pivot2Counts = pivot2.ranges[rangeName].counts;
                  Object.entries(pivot2Counts).forEach(([key, count]) => {
                    xs.push(key);
                    ys.push(parseFloat(pivot2Val));
                  });
                });
                trace['y'] = ys;
                trace['x'] = xs;
              } else {
                trace['x'] = Object.keys(pivot1Counts).map(key => key);
                trace['y'] = Object.entries(pivot1Counts).map(([key, count]) => count);
              }
              data.push(trace);
            });
          } else {
            layout['yaxis'] = {
              title: pivot1VarObj.displayName
            }
            pivot1Vals.forEach((pivot1Val) => {
              var pivot1 = pivot1Map[pivot1Val];
              var pivot1Counts = pivot1.ranges[rangeName].counts;
              var pivot2Map = pivot1.pivotMap;
              var trace = {};
              var facetField;
              trace['showlegend'] = true;
              trace['mode'] = 'lines+markers';
              trace['name'] = pivot1Val;
              if(window.varsRange[window.defaultRangeVar].classSimpleName == 'ZonedDateTime') {
                trace['x'] = Object.keys(pivot1Counts).map(key => moment.tz(key, Intl.DateTimeFormat().resolvedOptions().timeZone).format('YYYY-MM-DDTHH:mm:ss.SSSS'));
              } else {
                trace['x'] = Object.keys(pivot1Counts).map(key => key);
              }
              trace['y'] = Object.entries(pivot1Counts).map(([key, count]) => count);
              data.push(trace);
            });
          }
          Plotly.react('htmBodyGraphMapModelPage', data, layout);
        }
      }
    }
    window.originLayerGroups = window.originLayerGroups || {};
    window.rotationLayerGroups = window.rotationLayerGroups || {};

    // Graph Location
    window.mapLayers = {};

    window.bounds = null;
    if(window.listMapModelPage.filter(o => o.location)) {
      const coordinates = window.listMapModelPage.filter(o => o.location).map((c) => {
        return [c.location.coordinates[0], c.location.coordinates[1]];
      });
      window.bounds = coordinates.reduce((bounds, coord) => {
        return bounds.extend(coord);
      }, new window.maplibregl.LngLatBounds(coordinates[0], coordinates[0]));
      window.center = window.bounds.getCenter().toArray();
    } else {
      const coordinates = [window.DEFAULT_MAP_LOCATION];
      window.bounds = coordinates.reduce((bounds, coord) => {
        return bounds.extend(coord);
      }, new window.maplibregl.LngLatBounds(coordinates[0], coordinates[0]));
      window.center = window.bounds.getCenter().toArray();
    }
    function onEachFeature(feature, layer) {
      let popupContent = htmTooltipMapModel(feature, layer);
      layer.bindPopup(popupContent);
      window.mapLayers[feature.properties.id] = layer;
    };
    if(!window.mapMapModel && document.getElementById('htmBodyGraphLocationMapModelPage')) {
      window.mapMapModel = new maplibregl.Map({
        style: 'https://tiles.openfreemap.org/styles/liberty'
        , terrainSkirtLength: 'none'
        , container: 'htmBodyGraphLocationMapModelPage'
        , zoom: window.DEFAULT_MAP_ZOOM
        , center: window.center
        , pitch: window.DEFAULT_MAP_PITCH ? window.DEFAULT_MAP_PITCH : 45
        , bearing: 0
        , maxPitch: 90
        , canvasContextAttributes: { antialias: true }
      });

      window.mapMapModel.addControl(new window.MaplibreTerradrawControl({modes: ['polygon', 'select', 'delete-selection', 'delete'], open: true}));
      window.mapMapModel.addControl(new maplibregl.NavigationControl({ visualizePitch: true }));
      window.mapMapModel.on('load', async () => {
        window.threeDManager = new window.ThreeDManager();
        await window.threeDManager.init();
        window.mapMapModel.on('remove', () => window.threeDManager.destroy());
        window.mapMapModel.setProjection({ type: 'globe' });

        await pageGraphMapModel();
      });
    } else if(window.mapMapModel) {
      await Promise.all(
      window.listMapModelPage.map(async (result, index) => {
        if(result.location) {
          var shapes = [];
          if(Array.isArray(result.location))
            shapes = shapes.concat(result.location);
          else
            shapes.push(result.location);
          var features = [];
          shapes.forEach(function(shape, index) {
            features.push({
              "type": "Feature"
              , "properties": result
              , "geometry": shape
              , "index": index
            });
          });
          const featureCollection = { type: 'FeatureCollection', features: features };

          // 3D
    const layer3dId = result.entityShortId + '_3D';
          let layer3d = window.mapMapModel.getLayer(layer3dId);
          if(!layer3d) {
            layer3d = window.threeDManager.createLayer({ id: layer3dId });
            window.mapMapModel.addLayer(layer3d);
          }

          const modelOrigin = [result.location.coordinates[0], result.location.coordinates[1]];
          const modelAltitude = parseFloat(result.altitudeMeters);
          const modelRotate = result.rotation || [0, 0, 0];

          let originLayerGroup = window.originLayerGroups[layer3dId];
          if (!originLayerGroup) {
            originLayerGroup = new window.THREE.Group();
            originLayerGroup.matrixAutoUpdate = false;
            layer3d.three.getScene().add(originLayerGroup);
            window.originLayerGroups[layer3dId] = originLayerGroup;
          }

          const targetMatrix = window.threeDManager.getEcefMatrix({
            point: modelOrigin
            , height: modelAltitude
          });

          // Animate the matrix transition over 1 second (1000ms)
          await new Promise((resolve) => {
            const startPos = new window.THREE.Vector3();
            const startRot = new window.THREE.Quaternion();
            const startScale = new window.THREE.Vector3();

            const targetPos = new window.THREE.Vector3();
            const targetRot = new window.THREE.Quaternion();
            const targetScale = new window.THREE.Vector3();

            // Decompose current vs target matrices
            originLayerGroup.matrix.decompose(startPos, startRot, startScale);
            targetMatrix.decompose(targetPos, targetRot, targetScale);

            const duration = 1000;
            const startTime = performance.now();

            function animate(currentTime) {
              const elapsed = currentTime - startTime;
              const progress = Math.min(elapsed / duration, 1.0);
              // Cubic ease-out interpolation for a smooth deceleration
              const easeProgress = 1 - Math.pow(1 - progress, 3);

              startPos.lerp(targetPos, easeProgress);
              startRot.slerp(targetRot, easeProgress);
              startScale.lerp(targetScale, easeProgress);

              originLayerGroup.matrix.compose(startPos, startRot, startScale);
              originLayerGroup.matrixWorldNeedsUpdate = true;
              window.mapMapModel.triggerRepaint();
              if (progress < 1.0) {
                requestAnimationFrame(animate);
              } else {
                resolve(); // Animation finished
              }
            }
            requestAnimationFrame(animate);
          });

          // Child group handles local X, Y, and Z rotations
          let rotationLayerGroup = window.rotationLayerGroups[layer3dId];
          if (!rotationLayerGroup) {
            rotationLayerGroup = new window.THREE.Group();
            originLayerGroup.add(rotationLayerGroup);
            window.rotationLayerGroups[layer3dId] = rotationLayerGroup;
          }

          rotationLayerGroup.rotation.set(
              window.THREE.MathUtils.degToRad(modelRotate[0] || 0)  // X axis (Roll)
          , window.THREE.MathUtils.degToRad(modelRotate[1] || 0)  // Y axis (Pitch)
          , window.THREE.MathUtils.degToRad(modelRotate[2] || 0)   // Z axis (Yaw)
          );

          if (rotationLayerGroup.children.length === 0) {
            const model = await new window.GLTFLoader().loadAsync(result.gltfPath);
            rotationLayerGroup.add(model.scene);

            // Add basic lighting to your Three.js scene
            const ambientLight = new window.THREE.AmbientLight(0xffffff, 1.5);
            model.scene.add(ambientLight);
            const directionalLight = new window.THREE.DirectionalLight(0xffffff, 2.5);
            directionalLight.position.set(0, 100, 100);
            model.scene.add(directionalLight);

            model.scene.traverse((child) => {
              if (child.isMesh) {
                child.material.needsUpdate = true;
                if (child.material.transparent) {
                  child.material.depthWrite = true;
                }
              }
            });
          }

          // 2D
    const layer2dId = result.entityShortId + '_2D';
          const paint = jsStyleMapModel(features[0]);
          if(window.mapMapModel.getSource(layer2dId)) {
            window.mapMapModel.getSource(layer2dId).setData(featureCollection);
          } else {
            window.mapMapModel.addSource(layer2dId, {
              type: 'geojson'
              , data: featureCollection
            });
            window.mapMapModel.addLayer({ id: layer2dId, type: 'circle', source: layer2dId, paint: paint});
          }
          window.mapMapModel.on('contextmenu', layer2dId, (e) => {
            e.preventDefault();
            if(window.pointMenuPopup)
              window.pointMenuPopup.remove();
            const feature = e.features[0];
            const props = feature.properties;
            const coordinates = feature.geometry.coordinates.slice();
            const menu = document.createElement('div');
            menu.style.cssText = 'display:flex; flex-direction:column; min-width:140px; font-family:sans-serif;';
            const title = document.createElement('div');
            title.textContent = props.name || `Point #${props.index}`;
            title.style.cssText = 'font-weight:bold; padding:6px 10px; border-bottom:1px solid #eee; font-size:12px; color:#555;';
            menu.appendChild(title);
            const actionBtn = document.createElement('button');
            actionBtn.textContent = 'Set location of ' + result.objectTitle;
            actionBtn.style.cssText = 'background:none; border:none; padding:8px 10px; text-align:left; cursor:pointer; font-size:13px;';
            actionBtn.onmouseover = () => (actionBtn.style.background = '#f0f0f0');
            actionBtn.onmouseout = () => (actionBtn.style.background = 'none');
            actionBtn.onclick = () => {
              patchMapModelLocation(event.layer, { coordinates: [event.layer.getLatLng()['lng'], event.layer.getLatLng()['lat']], type: "Point" });
            pointMenuPopup.remove();
            };
            menu.appendChild(actionBtn);
            pointMenuPopup = new maplibregl.Popup({ closeButton: false, offset: 10 })
                .setLngLat(coordinates)
                .setDOMContent(menu)
                .addTo(window.mapMapModel);
            if(event.layerType == 'marker') {
              contextmenuItems.push({
                text: 'Set location of ' + result.objectTitle
                , callback: function(event2) {
                }
              });
            }
          });
          window.mapMapModel.on('mouseenter', layer2dId, () => {
            window.mapMapModel.getCanvas().style.cursor = 'pointer';
          });
          window.mapMapModel.on('mouseleave', layer2dId, () => {
            window.mapMapModel.getCanvas().style.cursor = '';
          });
        }
      }));
      window.mapMapModel.triggerRepaint();
    }
  }
}
function patchMapModelLocation(target, location) {
  patchMapModelVal([{ name: 'softCommit', value: 'true' }, { name: 'fq', value: 'entityShortId:' + result.entityShortId }]
      , 'setLocation', location
      , target
      , function(response, e) { addGlow(target); }
      , function(response, e) { addError(target); }
      );
}

function animateStats() {
  document.querySelector('#pageSearchVal-fqMapModel_time').textContent = '';
  searchPage('MapModel', function() {
    let speedRate = parseFloat(document.querySelector('#animateStatsSpeed')?.value) * 1000;
    let xStep = parseFloat(document.querySelector('#animateStatsStep')?.value);
    let xMin = parseFloat(document.querySelector('#animateStatsMin')?.value);
    let xMax = parseFloat(document.querySelector('#animateStatsMax')?.value);
    let x = xMin;

    let animateInterval = window.setInterval(() => {
      x = x + xStep;
      if (x > xMax || x < 0) {
        clearInterval(animateInterval);
      }
      document.querySelector('#fqMapModel_time').value = x;
      document.querySelector('#fqMapModel_time').onchange();
      searchPage('MapModel');
    }, speedRate);
  });
}

// Search //

async function searchMapModel($formFilters, success, error) {
  var filters = searchMapModelFilters($formFilters);
  if(success == null)
    success = function( data, textStatus, jQxhr ) {};
  if(error == null)
    error = function( jqXhr, target2 ) {};

  searchMapModelVals(filters, target, success, error);
}

function searchMapModelFilters($formFilters) {
  var filters = [];
  if($formFilters) {

    var filterPk = $formFilters.querySelector('.valuePk')?.value;
    if(filterPk != null && filterPk !== '')
      filters.push({ name: 'fq', value: 'pk:' + filterPk });

    var filterCreated = $formFilters.querySelector('.valueCreated')?.value;
    if(filterCreated != null && filterCreated !== '')
      filters.push({ name: 'fq', value: 'created:' + filterCreated });

    var filterModified = $formFilters.querySelector('.valueModified')?.value;
    if(filterModified != null && filterModified !== '')
      filters.push({ name: 'fq', value: 'modified:' + filterModified });

    var $filterArchivedCheckbox = $formFilters.querySelector('input.valueArchived[type = "checkbox"]');
    var $filterArchivedSelect = $formFilters.querySelector('select.valueArchived');
    var filterArchived = $filterArchivedSelect.length ? $filterArchivedSelect.value : $filterArchivedCheckbox.checked;
    var filterArchivedSelectVal = $formFilters.querySelector('select.filterArchived')?.value;
    var filterArchived = null;
    if(filterArchivedSelectVal !== '')
      filterArchived = filterArchivedSelectVal == 'true';
    if(filterArchived != null && filterArchived === true)
      filters.push({ name: 'fq', value: 'archived:' + filterArchived });

    var filterName = $formFilters.querySelector('.valueName')?.value;
    if(filterName != null && filterName !== '')
      filters.push({ name: 'fq', value: 'name:' + filterName });

    var filterDescription = $formFilters.querySelector('.valueDescription')?.value;
    if(filterDescription != null && filterDescription !== '')
      filters.push({ name: 'fq', value: 'description:' + filterDescription });

    var filterLocation = $formFilters.querySelector('.valueLocation')?.value;
    if(filterLocation != null && filterLocation !== '')
      filters.push({ name: 'fq', value: 'location:' + filterLocation });

    var filterColor = $formFilters.querySelector('.valueColor')?.value;
    if(filterColor != null && filterColor !== '')
      filters.push({ name: 'fq', value: 'color:' + filterColor });

    var filterId = $formFilters.querySelector('.valueId')?.value;
    if(filterId != null && filterId !== '')
      filters.push({ name: 'fq', value: 'id:' + filterId });

    var filterNgsildTenant = $formFilters.querySelector('.valueNgsildTenant')?.value;
    if(filterNgsildTenant != null && filterNgsildTenant !== '')
      filters.push({ name: 'fq', value: 'ngsildTenant:' + filterNgsildTenant });

    var filterNgsildPath = $formFilters.querySelector('.valueNgsildPath')?.value;
    if(filterNgsildPath != null && filterNgsildPath !== '')
      filters.push({ name: 'fq', value: 'ngsildPath:' + filterNgsildPath });

    var filterNgsildContext = $formFilters.querySelector('.valueNgsildContext')?.value;
    if(filterNgsildContext != null && filterNgsildContext !== '')
      filters.push({ name: 'fq', value: 'ngsildContext:' + filterNgsildContext });

    var filterNgsildData = $formFilters.querySelector('.valueNgsildData')?.value;
    if(filterNgsildData != null && filterNgsildData !== '')
      filters.push({ name: 'fq', value: 'ngsildData:' + filterNgsildData });

    var filterAltitude = $formFilters.querySelector('.valueAltitude')?.value;
    if(filterAltitude != null && filterAltitude !== '')
      filters.push({ name: 'fq', value: 'altitude:' + filterAltitude });

    var filterPitch = $formFilters.querySelector('.valuePitch')?.value;
    if(filterPitch != null && filterPitch !== '')
      filters.push({ name: 'fq', value: 'pitch:' + filterPitch });

    var filterYaw = $formFilters.querySelector('.valueYaw')?.value;
    if(filterYaw != null && filterYaw !== '')
      filters.push({ name: 'fq', value: 'yaw:' + filterYaw });

    var filterRoll = $formFilters.querySelector('.valueRoll')?.value;
    if(filterRoll != null && filterRoll !== '')
      filters.push({ name: 'fq', value: 'roll:' + filterRoll });

    var filterGltfPath = $formFilters.querySelector('.valueGltfPath')?.value;
    if(filterGltfPath != null && filterGltfPath !== '')
      filters.push({ name: 'fq', value: 'gltfPath:' + filterGltfPath });

    var filterClassCanonicalName = $formFilters.querySelector('.valueClassCanonicalName')?.value;
    if(filterClassCanonicalName != null && filterClassCanonicalName !== '')
      filters.push({ name: 'fq', value: 'classCanonicalName:' + filterClassCanonicalName });

    var filterClassSimpleName = $formFilters.querySelector('.valueClassSimpleName')?.value;
    if(filterClassSimpleName != null && filterClassSimpleName !== '')
      filters.push({ name: 'fq', value: 'classSimpleName:' + filterClassSimpleName });

    var filterClassCanonicalNames = $formFilters.querySelector('.valueClassCanonicalNames')?.value;
    if(filterClassCanonicalNames != null && filterClassCanonicalNames !== '')
      filters.push({ name: 'fq', value: 'classCanonicalNames:' + filterClassCanonicalNames });

    var filterSessionId = $formFilters.querySelector('.valueSessionId')?.value;
    if(filterSessionId != null && filterSessionId !== '')
      filters.push({ name: 'fq', value: 'sessionId:' + filterSessionId });

    var filterUserKey = $formFilters.querySelector('.valueUserKey')?.value;
    if(filterUserKey != null && filterUserKey !== '')
      filters.push({ name: 'fq', value: 'userKey:' + filterUserKey });

    var filterSaves = $formFilters.querySelector('.valueSaves')?.value;
    if(filterSaves != null && filterSaves !== '')
      filters.push({ name: 'fq', value: 'saves:' + filterSaves });

    var filterObjectTitle = $formFilters.querySelector('.valueObjectTitle')?.value;
    if(filterObjectTitle != null && filterObjectTitle !== '')
      filters.push({ name: 'fq', value: 'objectTitle:' + filterObjectTitle });

    var filterApiUrl = $formFilters.querySelector('.valueApiUrl')?.value;
    if(filterApiUrl != null && filterApiUrl !== '')
      filters.push({ name: 'fq', value: 'apiUrl:' + filterApiUrl });

    var filterDisplayPage = $formFilters.querySelector('.valueDisplayPage')?.value;
    if(filterDisplayPage != null && filterDisplayPage !== '')
      filters.push({ name: 'fq', value: 'displayPage:' + filterDisplayPage });

    var filterEditPage = $formFilters.querySelector('.valueEditPage')?.value;
    if(filterEditPage != null && filterEditPage !== '')
      filters.push({ name: 'fq', value: 'editPage:' + filterEditPage });

    var filterUserPage = $formFilters.querySelector('.valueUserPage')?.value;
    if(filterUserPage != null && filterUserPage !== '')
      filters.push({ name: 'fq', value: 'userPage:' + filterUserPage });

    var filterDownload = $formFilters.querySelector('.valueDownload')?.value;
    if(filterDownload != null && filterDownload !== '')
      filters.push({ name: 'fq', value: 'download:' + filterDownload });

    var filterObjectSuggest = $formFilters.querySelector('.valueObjectSuggest')?.value;
    if(filterObjectSuggest != null && filterObjectSuggest !== '')
      filters.push({ name: 'q', value: 'objectSuggest:' + filterObjectSuggest });

    var filterObjectText = $formFilters.querySelector('.valueObjectText')?.value;
    if(filterObjectText != null && filterObjectText !== '')
      filters.push({ name: 'fq', value: 'objectText:' + filterObjectText });

    var filterSolrId = $formFilters.querySelector('.valueSolrId')?.value;
    if(filterSolrId != null && filterSolrId !== '')
      filters.push({ name: 'fq', value: 'solrId:' + filterSolrId });

    var filterEntityShortId = $formFilters.querySelector('.valueEntityShortId')?.value;
    if(filterEntityShortId != null && filterEntityShortId !== '')
      filters.push({ name: 'fq', value: 'entityShortId:' + filterEntityShortId });

    var filterAltitudeMeters = $formFilters.querySelector('.valueAltitudeMeters')?.value;
    if(filterAltitudeMeters != null && filterAltitudeMeters !== '')
      filters.push({ name: 'fq', value: 'altitudeMeters:' + filterAltitudeMeters });

    var filterRotation = $formFilters.querySelector('.valueRotation')?.value;
    if(filterRotation != null && filterRotation !== '')
      filters.push({ name: 'fq', value: 'rotation:' + filterRotation });
  }
  return filters;
}

function searchMapModelVals(filters, target, success, error) {


  fetch(
    '/en-us/api/map-model?' + filters.map(function(m) { return m.name + '=' + encodeURIComponent(m.value) }).join('&')
    , {
      headers: {'Content-Type':'application/json; charset=utf-8'}
    }).then(response => {
      if(response.ok) {
        response.json().then((json) => {
          success(json, target);
        })
      } else {
        error(response, target);
      }
    })
    .catch(response => error(response, target));
}

function suggestMapModelObjectSuggest($formFilters, $list, target) {
  success = function( data, textStatus, jQxhr ) {
    if($list) {
      $list.innerHTML = '';
      data['list'].forEach((o, i) => {
        var $i = document.querySelector('<i class="{{ FONTAWESOME_STYLE }}  fa-map-location-dot"></i>');
        var $span = document.createElement('span');
        $span.setAttribute('class', '');
        $span.textContent = o['objectTitle'];
        var $li = document.createElement('li');
        var $a = document.createElement('a').setAttribute('href', o['editPage']);
        $a.append($i);
        $a.append($span);
        $li.append($a);
        $list.append($li);
      });
    }
  };
  error = function( jqXhr, target2 ) {};
  searchMapModelVals($formFilters, target, success, error);
}

// GET //

async function getMapModel(pk) {
  fetch(
    '/en-us/api/map-model/' + entityShortId
    , {
      headers: {'Content-Type':'application/json; charset=utf-8'}
    }).then(response => {
      if(response.ok) {
        response.json().then((json) => {
          success(json, target);
        })
      } else {
        error(response, target);
      }
    })
    .catch(response => error(response, target));
}
