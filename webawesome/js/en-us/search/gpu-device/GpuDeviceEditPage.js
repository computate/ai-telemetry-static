Promise.all([
    customElements.whenDefined('wa-button')
    , customElements.whenDefined('wa-input')
    , customElements.whenDefined('wa-select')
    , customElements.whenDefined('wa-radio')
    , customElements.whenDefined('wa-checkbox')
    , customElements.whenDefined('wa-dropdown')
    ]).then(() => {

          // PATCH created
          document.querySelector('#GpuDevice_Page_created')?.addEventListener('wa-clear', (event) => {
            event.currentTarget.setAttribute('data-clear', true);
            patchGpuDeviceVal([{ name: 'softCommit', value: 'true' }, { name: 'fq', value: 'gpuDeviceResource:' + event.currentTarget.getAttribute('data-gpuDeviceResource') }]
                , 'setCreated', null
                , event.currentTarget
                , function(response, target) { addGlow(target); }
                , function(response, target) { addError(target); }
                );
          });
          document.querySelector('#GpuDevice_Page_created')?.addEventListener('change', (event) => {
            if(event.currentTarget.getAttribute('data-clear')) {
            event.currentTarget.removeAttribute('data-clear');
            return true;
            }
            const form = document.querySelector('#PageForm_created');
            const valid = form.checkValidity();
            if(valid) {
              var timeZone = event.currentTarget.getAttribute('data-zone');
              var t1 = moment(event.currentTarget.value, "YYYY-MM-DDTHH:mm");
              var t2 = moment.tz(event.currentTarget.value, "YYYY-MM-DDTHH:mm", timeZone);
              var t3 = new Date(t1._d);
              t3.setTime(t1.toDate().getTime() + t2.toDate().getTime() - t1.toDate().getTime());
              var t = moment(t3);
              if(t) {
                var s = t.tz(timeZone).format('YYYY-MM-DDTHH:mm:ss.000') + '[' + timeZone + ']';
                patchGpuDeviceVal([{ name: 'softCommit', value: 'true' }, { name: 'fq', value: 'gpuDeviceResource:' + event.currentTarget.getAttribute('data-gpuDeviceResource') }]
                    , 'setCreated', s
                    , event.currentTarget
                    , function(response, target) { addGlow(target); }
                    , function(response, target) { addError(target); }
                    );
              }
            }
          });
          document.querySelector('#GpuDevice_Page_created')?.addEventListener('focus', (event) => {
            removeGlow(event.currentTarget);
          });
          document.querySelector('#GpuDevice_Page_created')?.addEventListener('blur', (event) => {
            const form = document.querySelector('#PageForm_created');
            const valid = form.reportValidity();
          });

          // PATCH archived
          document.querySelector('#GpuDevice_Page_archived')?.addEventListener('click', (event) => {
            const form = document.querySelector('#PageForm_archived');
            const valid = form.checkValidity();
            if(valid) {
              var confirmResponse = confirm('Are you sure you want to archive that?'); 
              if(confirmResponse) { 
                patchGpuDeviceVal([{ name: 'softCommit', value: 'true' }, { name: 'fq', value: 'gpuDeviceResource:' + event.currentTarget.getAttribute('data-gpuDeviceResource') }]
                    , 'setArchived', !(event.currentTarget.getAttribute('data-val') === 'true')
                    , event.currentTarget
                    , function(response, target) { addGlow(target); }
                    , function(response, target) { addError(target); }
                    );
              }
            }
          });
          document.querySelector('#GpuDevice_Page_archived')?.addEventListener('focus', (event) => {
            removeGlow(event.currentTarget);
          });
          document.querySelector('#GpuDevice_Page_archived')?.addEventListener('blur', (event) => {
            const form = document.querySelector('#PageForm_archived');
            const valid = form.reportValidity();
          });

          // PATCH hubId
          document.querySelector('#GpuDevice_Page_hubId')?.addEventListener('wa-clear', (event) => {
            event.currentTarget.setAttribute('data-clear', true);
            patchGpuDeviceVal([{ name: 'softCommit', value: 'true' }, { name: 'fq', value: 'gpuDeviceResource:' + event.currentTarget.getAttribute('data-gpuDeviceResource') }]
                , 'setHubId', null
                , event.currentTarget
                , function(response, target) { addGlow(target); }
                , function(response, target) { addError(target); }
                );
          });
          document.querySelector('#GpuDevice_Page_hubId')?.addEventListener('change', (event) => {
            if(event.currentTarget.getAttribute('data-clear')) {
            event.currentTarget.removeAttribute('data-clear');
            return true;
            }
            const form = document.querySelector('#PageForm_hubId');
            const valid = form.checkValidity();
            if(valid) {
              patchGpuDeviceVal([{ name: 'softCommit', value: 'true' }, { name: 'fq', value: 'gpuDeviceResource:' + event.currentTarget.getAttribute('data-gpuDeviceResource') }]
                  , 'setHubId', event.currentTarget.value
                  , event.currentTarget
                  , function(response, target) { addGlow(target); }
                  , function(response, target) { addError(target); }
                  );
            }
          });
          document.querySelector('#GpuDevice_Page_hubId')?.addEventListener('focus', (event) => {
            removeGlow(event.currentTarget);
          });
          document.querySelector('#GpuDevice_Page_hubId')?.addEventListener('blur', (event) => {
            const form = document.querySelector('#PageForm_hubId');
            const valid = form.reportValidity();
          });

          // PATCH clusterName
          document.querySelector('#GpuDevice_Page_clusterName')?.addEventListener('wa-clear', (event) => {
            event.currentTarget.setAttribute('data-clear', true);
            patchGpuDeviceVal([{ name: 'softCommit', value: 'true' }, { name: 'fq', value: 'gpuDeviceResource:' + event.currentTarget.getAttribute('data-gpuDeviceResource') }]
                , 'setClusterName', null
                , event.currentTarget
                , function(response, target) { addGlow(target); }
                , function(response, target) { addError(target); }
                );
          });
          document.querySelector('#GpuDevice_Page_clusterName')?.addEventListener('change', (event) => {
            if(event.currentTarget.getAttribute('data-clear')) {
            event.currentTarget.removeAttribute('data-clear');
            return true;
            }
            const form = document.querySelector('#PageForm_clusterName');
            const valid = form.checkValidity();
            if(valid) {
              patchGpuDeviceVal([{ name: 'softCommit', value: 'true' }, { name: 'fq', value: 'gpuDeviceResource:' + event.currentTarget.getAttribute('data-gpuDeviceResource') }]
                  , 'setClusterName', event.currentTarget.value
                  , event.currentTarget
                  , function(response, target) { addGlow(target); }
                  , function(response, target) { addError(target); }
                  );
            }
          });
          document.querySelector('#GpuDevice_Page_clusterName')?.addEventListener('focus', (event) => {
            removeGlow(event.currentTarget);
          });
          document.querySelector('#GpuDevice_Page_clusterName')?.addEventListener('blur', (event) => {
            const form = document.querySelector('#PageForm_clusterName');
            const valid = form.reportValidity();
          });

          // PATCH nodeName
          document.querySelector('#GpuDevice_Page_nodeName')?.addEventListener('wa-clear', (event) => {
            event.currentTarget.setAttribute('data-clear', true);
            patchGpuDeviceVal([{ name: 'softCommit', value: 'true' }, { name: 'fq', value: 'gpuDeviceResource:' + event.currentTarget.getAttribute('data-gpuDeviceResource') }]
                , 'setNodeName', null
                , event.currentTarget
                , function(response, target) { addGlow(target); }
                , function(response, target) { addError(target); }
                );
          });
          document.querySelector('#GpuDevice_Page_nodeName')?.addEventListener('change', (event) => {
            if(event.currentTarget.getAttribute('data-clear')) {
            event.currentTarget.removeAttribute('data-clear');
            return true;
            }
            const form = document.querySelector('#PageForm_nodeName');
            const valid = form.checkValidity();
            if(valid) {
              patchGpuDeviceVal([{ name: 'softCommit', value: 'true' }, { name: 'fq', value: 'gpuDeviceResource:' + event.currentTarget.getAttribute('data-gpuDeviceResource') }]
                  , 'setNodeName', event.currentTarget.value
                  , event.currentTarget
                  , function(response, target) { addGlow(target); }
                  , function(response, target) { addError(target); }
                  );
            }
          });
          document.querySelector('#GpuDevice_Page_nodeName')?.addEventListener('focus', (event) => {
            removeGlow(event.currentTarget);
          });
          document.querySelector('#GpuDevice_Page_nodeName')?.addEventListener('blur', (event) => {
            const form = document.querySelector('#PageForm_nodeName');
            const valid = form.reportValidity();
          });

          // PATCH gpuDeviceNumber
          document.querySelector('#GpuDevice_Page_gpuDeviceNumber')?.addEventListener('wa-clear', (event) => {
            event.currentTarget.setAttribute('data-clear', true);
            patchGpuDeviceVal([{ name: 'softCommit', value: 'true' }, { name: 'fq', value: 'gpuDeviceResource:' + event.currentTarget.getAttribute('data-gpuDeviceResource') }]
                , 'setGpuDeviceNumber', null
                , event.currentTarget
                , function(response, target) { addGlow(target); }
                , function(response, target) { addError(target); }
                );
          });
          document.querySelector('#GpuDevice_Page_gpuDeviceNumber')?.addEventListener('change', (event) => {
            if(event.currentTarget.getAttribute('data-clear')) {
            event.currentTarget.removeAttribute('data-clear');
            return true;
            }
            const form = document.querySelector('#PageForm_gpuDeviceNumber');
            const valid = form.checkValidity();
            if(valid) {
              patchGpuDeviceVal([{ name: 'softCommit', value: 'true' }, { name: 'fq', value: 'gpuDeviceResource:' + event.currentTarget.getAttribute('data-gpuDeviceResource') }]
                  , 'setGpuDeviceNumber', event.currentTarget.value
                  , event.currentTarget
                  , function(response, target) { addGlow(target); }
                  , function(response, target) { addError(target); }
                  );
            }
          });
          document.querySelector('#GpuDevice_Page_gpuDeviceNumber')?.addEventListener('focus', (event) => {
            removeGlow(event.currentTarget);
          });
          document.querySelector('#GpuDevice_Page_gpuDeviceNumber')?.addEventListener('blur', (event) => {
            const form = document.querySelector('#PageForm_gpuDeviceNumber');
            const valid = form.reportValidity();
          });

          // PATCH modelName
          document.querySelector('#GpuDevice_Page_modelName')?.addEventListener('wa-clear', (event) => {
            event.currentTarget.setAttribute('data-clear', true);
            patchGpuDeviceVal([{ name: 'softCommit', value: 'true' }, { name: 'fq', value: 'gpuDeviceResource:' + event.currentTarget.getAttribute('data-gpuDeviceResource') }]
                , 'setModelName', null
                , event.currentTarget
                , function(response, target) { addGlow(target); }
                , function(response, target) { addError(target); }
                );
          });
          document.querySelector('#GpuDevice_Page_modelName')?.addEventListener('change', (event) => {
            if(event.currentTarget.getAttribute('data-clear')) {
            event.currentTarget.removeAttribute('data-clear');
            return true;
            }
            const form = document.querySelector('#PageForm_modelName');
            const valid = form.checkValidity();
            if(valid) {
              patchGpuDeviceVal([{ name: 'softCommit', value: 'true' }, { name: 'fq', value: 'gpuDeviceResource:' + event.currentTarget.getAttribute('data-gpuDeviceResource') }]
                  , 'setModelName', event.currentTarget.value
                  , event.currentTarget
                  , function(response, target) { addGlow(target); }
                  , function(response, target) { addError(target); }
                  );
            }
          });
          document.querySelector('#GpuDevice_Page_modelName')?.addEventListener('focus', (event) => {
            removeGlow(event.currentTarget);
          });
          document.querySelector('#GpuDevice_Page_modelName')?.addEventListener('blur', (event) => {
            const form = document.querySelector('#PageForm_modelName');
            const valid = form.reportValidity();
          });

          // PATCH description
          document.querySelector('#GpuDevice_Page_description')?.addEventListener('wa-clear', (event) => {
            event.currentTarget.setAttribute('data-clear', true);
            patchGpuDeviceVal([{ name: 'softCommit', value: 'true' }, { name: 'fq', value: 'gpuDeviceResource:' + event.currentTarget.getAttribute('data-gpuDeviceResource') }]
                , 'setDescription', null
                , event.currentTarget
                , function(response, target) { addGlow(target); }
                , function(response, target) { addError(target); }
                );
          });
          document.querySelector('#GpuDevice_Page_description')?.addEventListener('change', (event) => {
            if(event.currentTarget.getAttribute('data-clear')) {
            event.currentTarget.removeAttribute('data-clear');
            return true;
            }
            const form = document.querySelector('#PageForm_description');
            const valid = form.checkValidity();
            if(valid) {
              patchGpuDeviceVal([{ name: 'softCommit', value: 'true' }, { name: 'fq', value: 'gpuDeviceResource:' + event.currentTarget.getAttribute('data-gpuDeviceResource') }]
                  , 'setDescription', event.currentTarget.value
                  , event.currentTarget
                  , function(response, target) { addGlow(target); }
                  , function(response, target) { addError(target); }
                  );
            }
          });
          document.querySelector('#GpuDevice_Page_description')?.addEventListener('focus', (event) => {
            removeGlow(event.currentTarget);
          });
          document.querySelector('#GpuDevice_Page_description')?.addEventListener('blur', (event) => {
            const form = document.querySelector('#PageForm_description');
            const valid = form.reportValidity();
          });

          // PATCH gpuDeviceUtilization
          document.querySelector('#GpuDevice_Page_gpuDeviceUtilization')?.addEventListener('wa-clear', (event) => {
            event.currentTarget.setAttribute('data-clear', true);
            patchGpuDeviceVal([{ name: 'softCommit', value: 'true' }, { name: 'fq', value: 'gpuDeviceResource:' + event.currentTarget.getAttribute('data-gpuDeviceResource') }]
                , 'setGpuDeviceUtilization', null
                , event.currentTarget
                , function(response, target) { addGlow(target); }
                , function(response, target) { addError(target); }
                );
          });
          document.querySelector('#GpuDevice_Page_gpuDeviceUtilization')?.addEventListener('change', (event) => {
            if(event.currentTarget.getAttribute('data-clear')) {
            event.currentTarget.removeAttribute('data-clear');
            return true;
            }
            const form = document.querySelector('#PageForm_gpuDeviceUtilization');
            const valid = form.checkValidity();
            if(valid) {
              patchGpuDeviceVal([{ name: 'softCommit', value: 'true' }, { name: 'fq', value: 'gpuDeviceResource:' + event.currentTarget.getAttribute('data-gpuDeviceResource') }]
                  , 'setGpuDeviceUtilization', event.currentTarget.value
                  , event.currentTarget
                  , function(response, target) { addGlow(target); }
                  , function(response, target) { addError(target); }
                  );
            }
          });
          document.querySelector('#GpuDevice_Page_gpuDeviceUtilization')?.addEventListener('focus', (event) => {
            removeGlow(event.currentTarget);
          });
          document.querySelector('#GpuDevice_Page_gpuDeviceUtilization')?.addEventListener('blur', (event) => {
            const form = document.querySelector('#PageForm_gpuDeviceUtilization');
            const valid = form.reportValidity();
          });

          // PATCH id
          document.querySelector('#GpuDevice_Page_id')?.addEventListener('wa-clear', (event) => {
            event.currentTarget.setAttribute('data-clear', true);
            patchGpuDeviceVal([{ name: 'softCommit', value: 'true' }, { name: 'fq', value: 'gpuDeviceResource:' + event.currentTarget.getAttribute('data-gpuDeviceResource') }]
                , 'setId', null
                , event.currentTarget
                , function(response, target) { addGlow(target); }
                , function(response, target) { addError(target); }
                );
          });
          document.querySelector('#GpuDevice_Page_id')?.addEventListener('change', (event) => {
            if(event.currentTarget.getAttribute('data-clear')) {
            event.currentTarget.removeAttribute('data-clear');
            return true;
            }
            const form = document.querySelector('#PageForm_id');
            const valid = form.checkValidity();
            if(valid) {
              patchGpuDeviceVal([{ name: 'softCommit', value: 'true' }, { name: 'fq', value: 'gpuDeviceResource:' + event.currentTarget.getAttribute('data-gpuDeviceResource') }]
                  , 'setId', event.currentTarget.value
                  , event.currentTarget
                  , function(response, target) { addGlow(target); }
                  , function(response, target) { addError(target); }
                  );
            }
          });
          document.querySelector('#GpuDevice_Page_id')?.addEventListener('focus', (event) => {
            removeGlow(event.currentTarget);
          });
          document.querySelector('#GpuDevice_Page_id')?.addEventListener('blur', (event) => {
            const form = document.querySelector('#PageForm_id');
            const valid = form.reportValidity();
          });

          // PATCH ngsildTenant
          document.querySelector('#GpuDevice_Page_ngsildTenant')?.addEventListener('wa-clear', (event) => {
            event.currentTarget.setAttribute('data-clear', true);
            patchGpuDeviceVal([{ name: 'softCommit', value: 'true' }, { name: 'fq', value: 'gpuDeviceResource:' + event.currentTarget.getAttribute('data-gpuDeviceResource') }]
                , 'setNgsildTenant', null
                , event.currentTarget
                , function(response, target) { addGlow(target); }
                , function(response, target) { addError(target); }
                );
          });
          document.querySelector('#GpuDevice_Page_ngsildTenant')?.addEventListener('change', (event) => {
            if(event.currentTarget.getAttribute('data-clear')) {
            event.currentTarget.removeAttribute('data-clear');
            return true;
            }
            const form = document.querySelector('#PageForm_ngsildTenant');
            const valid = form.checkValidity();
            if(valid) {
              patchGpuDeviceVal([{ name: 'softCommit', value: 'true' }, { name: 'fq', value: 'gpuDeviceResource:' + event.currentTarget.getAttribute('data-gpuDeviceResource') }]
                  , 'setNgsildTenant', event.currentTarget.value
                  , event.currentTarget
                  , function(response, target) { addGlow(target); }
                  , function(response, target) { addError(target); }
                  );
            }
          });
          document.querySelector('#GpuDevice_Page_ngsildTenant')?.addEventListener('focus', (event) => {
            removeGlow(event.currentTarget);
          });
          document.querySelector('#GpuDevice_Page_ngsildTenant')?.addEventListener('blur', (event) => {
            const form = document.querySelector('#PageForm_ngsildTenant');
            const valid = form.reportValidity();
          });

          // PATCH ngsildPath
          document.querySelector('#GpuDevice_Page_ngsildPath')?.addEventListener('wa-clear', (event) => {
            event.currentTarget.setAttribute('data-clear', true);
            patchGpuDeviceVal([{ name: 'softCommit', value: 'true' }, { name: 'fq', value: 'gpuDeviceResource:' + event.currentTarget.getAttribute('data-gpuDeviceResource') }]
                , 'setNgsildPath', null
                , event.currentTarget
                , function(response, target) { addGlow(target); }
                , function(response, target) { addError(target); }
                );
          });
          document.querySelector('#GpuDevice_Page_ngsildPath')?.addEventListener('change', (event) => {
            if(event.currentTarget.getAttribute('data-clear')) {
            event.currentTarget.removeAttribute('data-clear');
            return true;
            }
            const form = document.querySelector('#PageForm_ngsildPath');
            const valid = form.checkValidity();
            if(valid) {
              patchGpuDeviceVal([{ name: 'softCommit', value: 'true' }, { name: 'fq', value: 'gpuDeviceResource:' + event.currentTarget.getAttribute('data-gpuDeviceResource') }]
                  , 'setNgsildPath', event.currentTarget.value
                  , event.currentTarget
                  , function(response, target) { addGlow(target); }
                  , function(response, target) { addError(target); }
                  );
            }
          });
          document.querySelector('#GpuDevice_Page_ngsildPath')?.addEventListener('focus', (event) => {
            removeGlow(event.currentTarget);
          });
          document.querySelector('#GpuDevice_Page_ngsildPath')?.addEventListener('blur', (event) => {
            const form = document.querySelector('#PageForm_ngsildPath');
            const valid = form.reportValidity();
          });

          // PATCH ngsildContext
          document.querySelector('#GpuDevice_Page_ngsildContext')?.addEventListener('wa-clear', (event) => {
            event.currentTarget.setAttribute('data-clear', true);
            patchGpuDeviceVal([{ name: 'softCommit', value: 'true' }, { name: 'fq', value: 'gpuDeviceResource:' + event.currentTarget.getAttribute('data-gpuDeviceResource') }]
                , 'setNgsildContext', null
                , event.currentTarget
                , function(response, target) { addGlow(target); }
                , function(response, target) { addError(target); }
                );
          });
          document.querySelector('#GpuDevice_Page_ngsildContext')?.addEventListener('change', (event) => {
            if(event.currentTarget.getAttribute('data-clear')) {
            event.currentTarget.removeAttribute('data-clear');
            return true;
            }
            const form = document.querySelector('#PageForm_ngsildContext');
            const valid = form.checkValidity();
            if(valid) {
              patchGpuDeviceVal([{ name: 'softCommit', value: 'true' }, { name: 'fq', value: 'gpuDeviceResource:' + event.currentTarget.getAttribute('data-gpuDeviceResource') }]
                  , 'setNgsildContext', event.currentTarget.value
                  , event.currentTarget
                  , function(response, target) { addGlow(target); }
                  , function(response, target) { addError(target); }
                  );
            }
          });
          document.querySelector('#GpuDevice_Page_ngsildContext')?.addEventListener('focus', (event) => {
            removeGlow(event.currentTarget);
          });
          document.querySelector('#GpuDevice_Page_ngsildContext')?.addEventListener('blur', (event) => {
            const form = document.querySelector('#PageForm_ngsildContext');
            const valid = form.reportValidity();
          });

          // PATCH ngsildData
          document.querySelector('#GpuDevice_Page_ngsildData')?.addEventListener('wa-clear', (event) => {
            event.currentTarget.setAttribute('data-clear', true);
            patchGpuDeviceVal([{ name: 'softCommit', value: 'true' }, { name: 'fq', value: 'gpuDeviceResource:' + event.currentTarget.getAttribute('data-gpuDeviceResource') }]
                , 'setNgsildData', null
                , event.currentTarget
                , function(response, target) { addGlow(target); }
                , function(response, target) { addError(target); }
                );
          });
          document.querySelector('#GpuDevice_Page_ngsildData')?.addEventListener('change', (event) => {
            if(event.currentTarget.getAttribute('data-clear')) {
            event.currentTarget.removeAttribute('data-clear');
            return true;
            }
            const form = document.querySelector('#PageForm_ngsildData');
            const valid = form.checkValidity();
            if(valid) {
              patchGpuDeviceVal([{ name: 'softCommit', value: 'true' }, { name: 'fq', value: 'gpuDeviceResource:' + event.currentTarget.getAttribute('data-gpuDeviceResource') }]
                  , 'setNgsildData', event.currentTarget.value == '' ? null : JSON.parse(event.currentTarget.value)
                  , event.currentTarget
                  , function(response, target) { addGlow(target); }
                  , function(response, target) { addError(target); }
                  );
            }
          });
          document.querySelector('#GpuDevice_Page_ngsildData')?.addEventListener('focus', (event) => {
            removeGlow(event.currentTarget);
          });
          document.querySelector('#GpuDevice_Page_ngsildData')?.addEventListener('blur', (event) => {
            const form = document.querySelector('#PageForm_ngsildData');
            const valid = form.reportValidity();
          });

          // PATCH location
          document.querySelector('#GpuDevice_Page_location')?.addEventListener('wa-clear', (event) => {
            event.currentTarget.setAttribute('data-clear', true);
            patchGpuDeviceVal([{ name: 'softCommit', value: 'true' }, { name: 'fq', value: 'gpuDeviceResource:' + event.currentTarget.getAttribute('data-gpuDeviceResource') }]
                , 'setLocation', null
                , event.currentTarget
                , function(response, target) { addGlow(target); }
                , function(response, target) { addError(target); }
                );
          });
          document.querySelector('#GpuDevice_Page_location')?.addEventListener('change', (event) => {
            if(event.currentTarget.getAttribute('data-clear')) {
            event.currentTarget.removeAttribute('data-clear');
            return true;
            }
            const form = document.querySelector('#PageForm_location');
            const valid = form.checkValidity();
            if(valid) {
              patchGpuDeviceVal([{ name: 'softCommit', value: 'true' }, { name: 'fq', value: 'gpuDeviceResource:' + event.currentTarget.getAttribute('data-gpuDeviceResource') }]
                  , 'setLocation', event.currentTarget.value == '' ? null : JSON.parse(event.currentTarget.value)
                  , event.currentTarget
                  , function(response, target) { addGlow(target); }
                  , function(response, target) { addError(target); }
                  );
            }
          });
          document.querySelector('#GpuDevice_Page_location')?.addEventListener('focus', (event) => {
            removeGlow(event.currentTarget);
          });
          document.querySelector('#GpuDevice_Page_location')?.addEventListener('blur', (event) => {
            const form = document.querySelector('#PageForm_location');
            const valid = form.reportValidity();
          });

          // PATCH sessionId
          document.querySelector('#GpuDevice_Page_sessionId')?.addEventListener('wa-clear', (event) => {
            event.currentTarget.setAttribute('data-clear', true);
            patchGpuDeviceVal([{ name: 'softCommit', value: 'true' }, { name: 'fq', value: 'gpuDeviceResource:' + event.currentTarget.getAttribute('data-gpuDeviceResource') }]
                , 'setSessionId', null
                , event.currentTarget
                , function(response, target) { addGlow(target); }
                , function(response, target) { addError(target); }
                );
          });
          document.querySelector('#GpuDevice_Page_sessionId')?.addEventListener('change', (event) => {
            if(event.currentTarget.getAttribute('data-clear')) {
            event.currentTarget.removeAttribute('data-clear');
            return true;
            }
            const form = document.querySelector('#PageForm_sessionId');
            const valid = form.checkValidity();
            if(valid) {
              patchGpuDeviceVal([{ name: 'softCommit', value: 'true' }, { name: 'fq', value: 'gpuDeviceResource:' + event.currentTarget.getAttribute('data-gpuDeviceResource') }]
                  , 'setSessionId', event.currentTarget.value
                  , event.currentTarget
                  , function(response, target) { addGlow(target); }
                  , function(response, target) { addError(target); }
                  );
            }
          });
          document.querySelector('#GpuDevice_Page_sessionId')?.addEventListener('focus', (event) => {
            removeGlow(event.currentTarget);
          });
          document.querySelector('#GpuDevice_Page_sessionId')?.addEventListener('blur', (event) => {
            const form = document.querySelector('#PageForm_sessionId');
            const valid = form.reportValidity();
          });

          // PATCH userKey
          document.querySelector('#GpuDevice_Page_userKey')?.addEventListener('wa-clear', (event) => {
            event.currentTarget.setAttribute('data-clear', true);
            patchGpuDeviceVal([{ name: 'softCommit', value: 'true' }, { name: 'fq', value: 'gpuDeviceResource:' + event.currentTarget.getAttribute('data-gpuDeviceResource') }]
                , 'setUserKey', null
                , event.currentTarget
                , function(response, target) { addGlow(target); }
                , function(response, target) { addError(target); }
                );
          });
          document.querySelector('#GpuDevice_Page_userKey')?.addEventListener('change', (event) => {
            if(event.currentTarget.getAttribute('data-clear')) {
            event.currentTarget.removeAttribute('data-clear');
            return true;
            }
            const form = document.querySelector('#PageForm_userKey');
            const valid = form.checkValidity();
            if(valid) {
              patchGpuDeviceVal([{ name: 'softCommit', value: 'true' }, { name: 'fq', value: 'gpuDeviceResource:' + event.currentTarget.getAttribute('data-gpuDeviceResource') }]
                  , 'setUserKey', event.currentTarget.value
                  , event.currentTarget
                  , function(response, target) { addGlow(target); }
                  , function(response, target) { addError(target); }
                  );
            }
          });
          document.querySelector('#GpuDevice_Page_userKey')?.addEventListener('focus', (event) => {
            removeGlow(event.currentTarget);
          });
          document.querySelector('#GpuDevice_Page_userKey')?.addEventListener('blur', (event) => {
            const form = document.querySelector('#PageForm_userKey');
            const valid = form.reportValidity();
          });

          // PATCH objectTitle
          document.querySelector('#GpuDevice_Page_objectTitle')?.addEventListener('wa-clear', (event) => {
            event.currentTarget.setAttribute('data-clear', true);
            patchGpuDeviceVal([{ name: 'softCommit', value: 'true' }, { name: 'fq', value: 'gpuDeviceResource:' + event.currentTarget.getAttribute('data-gpuDeviceResource') }]
                , 'setObjectTitle', null
                , event.currentTarget
                , function(response, target) { addGlow(target); }
                , function(response, target) { addError(target); }
                );
          });
          document.querySelector('#GpuDevice_Page_objectTitle')?.addEventListener('change', (event) => {
            if(event.currentTarget.getAttribute('data-clear')) {
            event.currentTarget.removeAttribute('data-clear');
            return true;
            }
            const form = document.querySelector('#PageForm_objectTitle');
            const valid = form.checkValidity();
            if(valid) {
              patchGpuDeviceVal([{ name: 'softCommit', value: 'true' }, { name: 'fq', value: 'gpuDeviceResource:' + event.currentTarget.getAttribute('data-gpuDeviceResource') }]
                  , 'setObjectTitle', event.currentTarget.value
                  , event.currentTarget
                  , function(response, target) { addGlow(target); }
                  , function(response, target) { addError(target); }
                  );
            }
          });
          document.querySelector('#GpuDevice_Page_objectTitle')?.addEventListener('focus', (event) => {
            removeGlow(event.currentTarget);
          });
          document.querySelector('#GpuDevice_Page_objectTitle')?.addEventListener('blur', (event) => {
            const form = document.querySelector('#PageForm_objectTitle');
            const valid = form.reportValidity();
          });

          // PATCH apiUrl
          document.querySelector('#GpuDevice_Page_apiUrl')?.addEventListener('wa-clear', (event) => {
            event.currentTarget.setAttribute('data-clear', true);
            patchGpuDeviceVal([{ name: 'softCommit', value: 'true' }, { name: 'fq', value: 'gpuDeviceResource:' + event.currentTarget.getAttribute('data-gpuDeviceResource') }]
                , 'setApiUrl', null
                , event.currentTarget
                , function(response, target) { addGlow(target); }
                , function(response, target) { addError(target); }
                );
          });
          document.querySelector('#GpuDevice_Page_apiUrl')?.addEventListener('change', (event) => {
            if(event.currentTarget.getAttribute('data-clear')) {
            event.currentTarget.removeAttribute('data-clear');
            return true;
            }
            const form = document.querySelector('#PageForm_apiUrl');
            const valid = form.checkValidity();
            if(valid) {
              patchGpuDeviceVal([{ name: 'softCommit', value: 'true' }, { name: 'fq', value: 'gpuDeviceResource:' + event.currentTarget.getAttribute('data-gpuDeviceResource') }]
                  , 'setApiUrl', event.currentTarget.value
                  , event.currentTarget
                  , function(response, target) { addGlow(target); }
                  , function(response, target) { addError(target); }
                  );
            }
          });
          document.querySelector('#GpuDevice_Page_apiUrl')?.addEventListener('focus', (event) => {
            removeGlow(event.currentTarget);
          });
          document.querySelector('#GpuDevice_Page_apiUrl')?.addEventListener('blur', (event) => {
            const form = document.querySelector('#PageForm_apiUrl');
            const valid = form.reportValidity();
          });

          // PATCH displayPage
          document.querySelector('#GpuDevice_Page_displayPage')?.addEventListener('wa-clear', (event) => {
            event.currentTarget.setAttribute('data-clear', true);
            patchGpuDeviceVal([{ name: 'softCommit', value: 'true' }, { name: 'fq', value: 'gpuDeviceResource:' + event.currentTarget.getAttribute('data-gpuDeviceResource') }]
                , 'setDisplayPage', null
                , event.currentTarget
                , function(response, target) { addGlow(target); }
                , function(response, target) { addError(target); }
                );
          });
          document.querySelector('#GpuDevice_Page_displayPage')?.addEventListener('change', (event) => {
            if(event.currentTarget.getAttribute('data-clear')) {
            event.currentTarget.removeAttribute('data-clear');
            return true;
            }
            const form = document.querySelector('#PageForm_displayPage');
            const valid = form.checkValidity();
            if(valid) {
              patchGpuDeviceVal([{ name: 'softCommit', value: 'true' }, { name: 'fq', value: 'gpuDeviceResource:' + event.currentTarget.getAttribute('data-gpuDeviceResource') }]
                  , 'setDisplayPage', event.currentTarget.value
                  , event.currentTarget
                  , function(response, target) { addGlow(target); }
                  , function(response, target) { addError(target); }
                  );
            }
          });
          document.querySelector('#GpuDevice_Page_displayPage')?.addEventListener('focus', (event) => {
            removeGlow(event.currentTarget);
          });
          document.querySelector('#GpuDevice_Page_displayPage')?.addEventListener('blur', (event) => {
            const form = document.querySelector('#PageForm_displayPage');
            const valid = form.reportValidity();
          });

          // PATCH editPage
          document.querySelector('#GpuDevice_Page_editPage')?.addEventListener('wa-clear', (event) => {
            event.currentTarget.setAttribute('data-clear', true);
            patchGpuDeviceVal([{ name: 'softCommit', value: 'true' }, { name: 'fq', value: 'gpuDeviceResource:' + event.currentTarget.getAttribute('data-gpuDeviceResource') }]
                , 'setEditPage', null
                , event.currentTarget
                , function(response, target) { addGlow(target); }
                , function(response, target) { addError(target); }
                );
          });
          document.querySelector('#GpuDevice_Page_editPage')?.addEventListener('change', (event) => {
            if(event.currentTarget.getAttribute('data-clear')) {
            event.currentTarget.removeAttribute('data-clear');
            return true;
            }
            const form = document.querySelector('#PageForm_editPage');
            const valid = form.checkValidity();
            if(valid) {
              patchGpuDeviceVal([{ name: 'softCommit', value: 'true' }, { name: 'fq', value: 'gpuDeviceResource:' + event.currentTarget.getAttribute('data-gpuDeviceResource') }]
                  , 'setEditPage', event.currentTarget.value
                  , event.currentTarget
                  , function(response, target) { addGlow(target); }
                  , function(response, target) { addError(target); }
                  );
            }
          });
          document.querySelector('#GpuDevice_Page_editPage')?.addEventListener('focus', (event) => {
            removeGlow(event.currentTarget);
          });
          document.querySelector('#GpuDevice_Page_editPage')?.addEventListener('blur', (event) => {
            const form = document.querySelector('#PageForm_editPage');
            const valid = form.reportValidity();
          });

          // PATCH userPage
          document.querySelector('#GpuDevice_Page_userPage')?.addEventListener('wa-clear', (event) => {
            event.currentTarget.setAttribute('data-clear', true);
            patchGpuDeviceVal([{ name: 'softCommit', value: 'true' }, { name: 'fq', value: 'gpuDeviceResource:' + event.currentTarget.getAttribute('data-gpuDeviceResource') }]
                , 'setUserPage', null
                , event.currentTarget
                , function(response, target) { addGlow(target); }
                , function(response, target) { addError(target); }
                );
          });
          document.querySelector('#GpuDevice_Page_userPage')?.addEventListener('change', (event) => {
            if(event.currentTarget.getAttribute('data-clear')) {
            event.currentTarget.removeAttribute('data-clear');
            return true;
            }
            const form = document.querySelector('#PageForm_userPage');
            const valid = form.checkValidity();
            if(valid) {
              patchGpuDeviceVal([{ name: 'softCommit', value: 'true' }, { name: 'fq', value: 'gpuDeviceResource:' + event.currentTarget.getAttribute('data-gpuDeviceResource') }]
                  , 'setUserPage', event.currentTarget.value
                  , event.currentTarget
                  , function(response, target) { addGlow(target); }
                  , function(response, target) { addError(target); }
                  );
            }
          });
          document.querySelector('#GpuDevice_Page_userPage')?.addEventListener('focus', (event) => {
            removeGlow(event.currentTarget);
          });
          document.querySelector('#GpuDevice_Page_userPage')?.addEventListener('blur', (event) => {
            const form = document.querySelector('#PageForm_userPage');
            const valid = form.reportValidity();
          });

          // PATCH download
          document.querySelector('#GpuDevice_Page_download')?.addEventListener('wa-clear', (event) => {
            event.currentTarget.setAttribute('data-clear', true);
            patchGpuDeviceVal([{ name: 'softCommit', value: 'true' }, { name: 'fq', value: 'gpuDeviceResource:' + event.currentTarget.getAttribute('data-gpuDeviceResource') }]
                , 'setDownload', null
                , event.currentTarget
                , function(response, target) { addGlow(target); }
                , function(response, target) { addError(target); }
                );
          });
          document.querySelector('#GpuDevice_Page_download')?.addEventListener('change', (event) => {
            if(event.currentTarget.getAttribute('data-clear')) {
            event.currentTarget.removeAttribute('data-clear');
            return true;
            }
            const form = document.querySelector('#PageForm_download');
            const valid = form.checkValidity();
            if(valid) {
              patchGpuDeviceVal([{ name: 'softCommit', value: 'true' }, { name: 'fq', value: 'gpuDeviceResource:' + event.currentTarget.getAttribute('data-gpuDeviceResource') }]
                  , 'setDownload', event.currentTarget.value
                  , event.currentTarget
                  , function(response, target) { addGlow(target); }
                  , function(response, target) { addError(target); }
                  );
            }
          });
          document.querySelector('#GpuDevice_Page_download')?.addEventListener('focus', (event) => {
            removeGlow(event.currentTarget);
          });
          document.querySelector('#GpuDevice_Page_download')?.addEventListener('blur', (event) => {
            const form = document.querySelector('#PageForm_download');
            const valid = form.reportValidity();
          });

          // PATCH gpuDeviceResource
          document.querySelector('#GpuDevice_Page_gpuDeviceResource')?.addEventListener('wa-clear', (event) => {
            event.currentTarget.setAttribute('data-clear', true);
            patchGpuDeviceVal([{ name: 'softCommit', value: 'true' }, { name: 'fq', value: 'gpuDeviceResource:' + event.currentTarget.getAttribute('data-gpuDeviceResource') }]
                , 'setGpuDeviceResource', null
                , event.currentTarget
                , function(response, target) { addGlow(target); }
                , function(response, target) { addError(target); }
                );
          });
          document.querySelector('#GpuDevice_Page_gpuDeviceResource')?.addEventListener('change', (event) => {
            if(event.currentTarget.getAttribute('data-clear')) {
            event.currentTarget.removeAttribute('data-clear');
            return true;
            }
            const form = document.querySelector('#PageForm_gpuDeviceResource');
            const valid = form.checkValidity();
            if(valid) {
              patchGpuDeviceVal([{ name: 'softCommit', value: 'true' }, { name: 'fq', value: 'gpuDeviceResource:' + event.currentTarget.getAttribute('data-gpuDeviceResource') }]
                  , 'setGpuDeviceResource', event.currentTarget.value
                  , event.currentTarget
                  , function(response, target) { addGlow(target); }
                  , function(response, target) { addError(target); }
                  );
            }
          });
          document.querySelector('#GpuDevice_Page_gpuDeviceResource')?.addEventListener('focus', (event) => {
            removeGlow(event.currentTarget);
          });
          document.querySelector('#GpuDevice_Page_gpuDeviceResource')?.addEventListener('blur', (event) => {
            const form = document.querySelector('#PageForm_gpuDeviceResource');
            const valid = form.reportValidity();
          });
});
