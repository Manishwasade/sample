(function(){
var translateObjs = {};
function trans(a, b) {
    var c = arguments['length'] === 0x1 ? [arguments[0x0]] : Array['apply'](null, arguments);
    return translateObjs[c[0x0]] = c, '';
}
function regTextVar(a, b) {
    var c = ![];
    return d(b);
    function d(k, l) {
        switch (k['toLowerCase']()) {
        case 'title':
        case 'subtitle':
        case 'photo.title':
        case 'photo.description':
            var m = (function () {
                switch (k['toLowerCase']()) {
                case 'title':
                case 'photo.title':
                    return 'media.label';
                case 'subtitle':
                    return 'media.data.subtitle';
                case 'photo.description':
                    return 'media.data.description';
                }
            }());
            if (m)
                return function () {
                    var r, s, t = (l && l['viewerName'] ? this['getComponentByName'](l['viewerName']) : undefined) || this['getMainViewer']();
                    if (k['toLowerCase']()['startsWith']('photo'))
                        r = this['getByClassName']('PhotoAlbumPlayListItem')['filter'](function (v) {
                            var w = v['get']('player');
                            return w && w['get']('viewerArea') == t;
                        })['map'](function (v) {
                            return v['get']('media')['get']('playList');
                        });
                    else
                        r = this['_getPlayListsWithViewer'](t), s = j['bind'](this, t);
                    if (!c) {
                        for (var u = 0x0; u < r['length']; ++u) {
                            r[u]['bind']('changing', f, this);
                        }
                        c = !![];
                    }
                    return i['call'](this, r, m, s);
                };
            break;
        case 'tour.name':
        case 'tour.description':
            return function () {
                return this['get']('data')['tour']['locManager']['trans'](k);
            };
        default:
            if (k['toLowerCase']()['startsWith']('viewer.')) {
                var n = k['split']('.'), o = n[0x1];
                if (o) {
                    var p = n['slice'](0x2)['join']('.');
                    return d(p, { 'viewerName': o });
                }
            } else {
                if (k['toLowerCase']()['startsWith']('quiz.') && 'Quiz' in TDV) {
                    var q = undefined, m = (function () {
                            switch (k['toLowerCase']()) {
                            case 'quiz.questions.answered':
                                return TDV['Quiz']['PROPERTY']['QUESTIONS_ANSWERED'];
                            case 'quiz.question.count':
                                return TDV['Quiz']['PROPERTY']['QUESTION_COUNT'];
                            case 'quiz.items.found':
                                return TDV['Quiz']['PROPERTY']['ITEMS_FOUND'];
                            case 'quiz.item.count':
                                return TDV['Quiz']['PROPERTY']['ITEM_COUNT'];
                            case 'quiz.score':
                                return TDV['Quiz']['PROPERTY']['SCORE'];
                            case 'quiz.score.total':
                                return TDV['Quiz']['PROPERTY']['TOTAL_SCORE'];
                            case 'quiz.time.remaining':
                                return TDV['Quiz']['PROPERTY']['REMAINING_TIME'];
                            case 'quiz.time.elapsed':
                                return TDV['Quiz']['PROPERTY']['ELAPSED_TIME'];
                            case 'quiz.time.limit':
                                return TDV['Quiz']['PROPERTY']['TIME_LIMIT'];
                            case 'quiz.media.items.found':
                                return TDV['Quiz']['PROPERTY']['PANORAMA_ITEMS_FOUND'];
                            case 'quiz.media.item.count':
                                return TDV['Quiz']['PROPERTY']['PANORAMA_ITEM_COUNT'];
                            case 'quiz.media.questions.answered':
                                return TDV['Quiz']['PROPERTY']['PANORAMA_QUESTIONS_ANSWERED'];
                            case 'quiz.media.question.count':
                                return TDV['Quiz']['PROPERTY']['PANORAMA_QUESTION_COUNT'];
                            case 'quiz.media.score':
                                return TDV['Quiz']['PROPERTY']['PANORAMA_SCORE'];
                            case 'quiz.media.score.total':
                                return TDV['Quiz']['PROPERTY']['PANORAMA_TOTAL_SCORE'];
                            case 'quiz.media.index':
                                return TDV['Quiz']['PROPERTY']['PANORAMA_INDEX'];
                            case 'quiz.media.count':
                                return TDV['Quiz']['PROPERTY']['PANORAMA_COUNT'];
                            case 'quiz.media.visited':
                                return TDV['Quiz']['PROPERTY']['PANORAMA_VISITED_COUNT'];
                            default:
                                var s = /quiz\.([\w_]+)\.(.+)/['exec'](k);
                                if (s) {
                                    q = s[0x1];
                                    switch ('quiz.' + s[0x2]) {
                                    case 'quiz.score':
                                        return TDV['Quiz']['OBJECTIVE_PROPERTY']['SCORE'];
                                    case 'quiz.score.total':
                                        return TDV['Quiz']['OBJECTIVE_PROPERTY']['TOTAL_SCORE'];
                                    case 'quiz.media.items.found':
                                        return TDV['Quiz']['OBJECTIVE_PROPERTY']['PANORAMA_ITEMS_FOUND'];
                                    case 'quiz.media.item.count':
                                        return TDV['Quiz']['OBJECTIVE_PROPERTY']['PANORAMA_ITEM_COUNT'];
                                    case 'quiz.media.questions.answered':
                                        return TDV['Quiz']['OBJECTIVE_PROPERTY']['PANORAMA_QUESTIONS_ANSWERED'];
                                    case 'quiz.media.question.count':
                                        return TDV['Quiz']['OBJECTIVE_PROPERTY']['PANORAMA_QUESTION_COUNT'];
                                    case 'quiz.questions.answered':
                                        return TDV['Quiz']['OBJECTIVE_PROPERTY']['QUESTIONS_ANSWERED'];
                                    case 'quiz.question.count':
                                        return TDV['Quiz']['OBJECTIVE_PROPERTY']['QUESTION_COUNT'];
                                    case 'quiz.items.found':
                                        return TDV['Quiz']['OBJECTIVE_PROPERTY']['ITEMS_FOUND'];
                                    case 'quiz.item.count':
                                        return TDV['Quiz']['OBJECTIVE_PROPERTY']['ITEM_COUNT'];
                                    case 'quiz.media.score':
                                        return TDV['Quiz']['OBJECTIVE_PROPERTY']['PANORAMA_SCORE'];
                                    case 'quiz.media.score.total':
                                        return TDV['Quiz']['OBJECTIVE_PROPERTY']['PANORAMA_TOTAL_SCORE'];
                                    }
                                }
                            }
                        }());
                    if (m)
                        return function () {
                            var r = this['get']('data')['quiz'];
                            if (r) {
                                if (!c) {
                                    if (q != undefined) {
                                        if (q == 'global') {
                                            var s = this['get']('data')['quizConfig'], t = s['objectives'];
                                            for (var u = 0x0, v = t['length']; u < v; ++u) {
                                                r['bind'](TDV['Quiz']['EVENT_OBJECTIVE_PROPERTIES_CHANGE'], h['call'](this, t[u]['id'], m), this);
                                            }
                                        } else
                                            r['bind'](TDV['Quiz']['EVENT_OBJECTIVE_PROPERTIES_CHANGE'], h['call'](this, q, m), this);
                                    } else
                                        r['bind'](TDV['Quiz']['EVENT_PROPERTIES_CHANGE'], g['call'](this, m), this);
                                    c = !![];
                                }
                                try {
                                    var w = 0x0;
                                    if (q != undefined) {
                                        if (q == 'global') {
                                            var s = this['get']('data')['quizConfig'], t = s['objectives'];
                                            for (var u = 0x0, v = t['length']; u < v; ++u) {
                                                w += r['getObjective'](t[u]['id'], m);
                                            }
                                        } else
                                            w = r['getObjective'](q, m);
                                    } else {
                                        w = r['get'](m);
                                        if (m == TDV['Quiz']['PROPERTY']['PANORAMA_INDEX'])
                                            w += 0x1;
                                    }
                                    return w;
                                } catch (x) {
                                    return undefined;
                                }
                            }
                        };
                }
            }
            break;
        }
        return function () {
            return '';
        };
    }
    function e() {
        var k = this['get']('data');
        k['updateText'](k['translateObjs'][a]);
    }
    function f(k) {
        var l = k['data']['nextSelectedIndex'];
        if (l >= 0x0) {
            var m = k['source']['get']('items')[l], n = function () {
                    m['unbind']('begin', n, this), e['call'](this);
                };
            m['bind']('begin', n, this);
        }
    }
    function g(k) {
        return function (l) {
            k in l && e['call'](this);
        }['bind'](this);
    }
    function h(k, l) {
        return function (m, n) {
            k == m && l in n && e['call'](this);
        }['bind'](this);
    }
    function i(k, l, m) {
        for (var n = 0x0; n < k['length']; ++n) {
            var o = k[n], p = o['get']('selectedIndex');
            if (p >= 0x0) {
                var q = l['split']('.'), r = o['get']('items')[p];
                if (m !== undefined && !m['call'](this, r))
                    continue;
                for (var s = 0x0; s < q['length']; ++s) {
                    if (r == undefined)
                        return '';
                    r = 'get' in r ? r['get'](q[s]) : r[q[s]];
                }
                return r;
            }
        }
        return '';
    }
    function j(k, l) {
        var m = l['get']('player');
        return m !== undefined && m['get']('viewerArea') == k;
    }
}
var script = {"children":["this.MainViewer","this.Button_A843F391_B8CB_D0FD_41BA_F0AED6DEB559","this.Button_A8F1F33A_B8C9_F02F_41C8_70E7452F76AC"],"scripts":{"initOverlayGroupRotationOnClick":TDV.Tour.Script.initOverlayGroupRotationOnClick,"getMediaWidth":TDV.Tour.Script.getMediaWidth,"stopGlobalAudios":TDV.Tour.Script.stopGlobalAudios,"setLocale":TDV.Tour.Script.setLocale,"quizSetItemFound":TDV.Tour.Script.quizSetItemFound,"getPlayListItems":TDV.Tour.Script.getPlayListItems,"getActivePlayerWithViewer":TDV.Tour.Script.getActivePlayerWithViewer,"setObjectsVisibilityByTags":TDV.Tour.Script.setObjectsVisibilityByTags,"pauseGlobalAudio":TDV.Tour.Script.pauseGlobalAudio,"clone":TDV.Tour.Script.clone,"textToSpeechComponent":TDV.Tour.Script.textToSpeechComponent,"setEndToItemIndex":TDV.Tour.Script.setEndToItemIndex,"getPlayListsWithMedia":TDV.Tour.Script.getPlayListsWithMedia,"getOverlays":TDV.Tour.Script.getOverlays,"openLink":TDV.Tour.Script.openLink,"visibleComponentsIfPlayerFlagEnabled":TDV.Tour.Script.visibleComponentsIfPlayerFlagEnabled,"startMeasurement":TDV.Tour.Script.startMeasurement,"setOverlaysVisibilityByTags":TDV.Tour.Script.setOverlaysVisibilityByTags,"assignObjRecursively":TDV.Tour.Script.assignObjRecursively,"keepCompVisible":TDV.Tour.Script.keepCompVisible,"getKey":TDV.Tour.Script.getKey,"_initTTSTooltips":TDV.Tour.Script._initTTSTooltips,"copyObjRecursively":TDV.Tour.Script.copyObjRecursively,"getQuizTotalObjectiveProperty":TDV.Tour.Script.getQuizTotalObjectiveProperty,"initQuiz":TDV.Tour.Script.initQuiz,"getMainViewer":TDV.Tour.Script.getMainViewer,"stopMeasurement":TDV.Tour.Script.stopMeasurement,"showComponentsWhileMouseOver":TDV.Tour.Script.showComponentsWhileMouseOver,"loadFromCurrentMediaPlayList":TDV.Tour.Script.loadFromCurrentMediaPlayList,"mixObject":TDV.Tour.Script.mixObject,"setModel3DCameraSequence":TDV.Tour.Script.setModel3DCameraSequence,"setMapLocation":TDV.Tour.Script.setMapLocation,"playAudioList":TDV.Tour.Script.playAudioList,"showPopupMedia":TDV.Tour.Script.showPopupMedia,"getPixels":TDV.Tour.Script.getPixels,"toggleMeasurement":TDV.Tour.Script.toggleMeasurement,"getPanoramaOverlayByName":TDV.Tour.Script.getPanoramaOverlayByName,"getRootOverlay":TDV.Tour.Script.getRootOverlay,"autotriggerAtStart":TDV.Tour.Script.autotriggerAtStart,"getActivePlayersWithViewer":TDV.Tour.Script.getActivePlayersWithViewer,"_getPlayListsWithViewer":TDV.Tour.Script._getPlayListsWithViewer,"setPanoramaCameraWithCurrentSpot":TDV.Tour.Script.setPanoramaCameraWithCurrentSpot,"setStartTimeVideo":TDV.Tour.Script.setStartTimeVideo,"getModel3DInnerObject":TDV.Tour.Script.getModel3DInnerObject,"pauseCurrentPlayers":TDV.Tour.Script.pauseCurrentPlayers,"executeFunctionWhenChange":TDV.Tour.Script.executeFunctionWhenChange,"enableVR":TDV.Tour.Script.enableVR,"stopGlobalAudio":TDV.Tour.Script.stopGlobalAudio,"clonePanoramaCamera":TDV.Tour.Script.clonePanoramaCamera,"updateMediaLabelFromPlayList":TDV.Tour.Script.updateMediaLabelFromPlayList,"setMainMediaByName":TDV.Tour.Script.setMainMediaByName,"setModel3DCameraSpot":TDV.Tour.Script.setModel3DCameraSpot,"_initSplitViewer":TDV.Tour.Script._initSplitViewer,"showPopupImage":TDV.Tour.Script.showPopupImage,"cleanAllMeasurements":TDV.Tour.Script.cleanAllMeasurements,"updateDeepLink":TDV.Tour.Script.updateDeepLink,"getPlayListItemByMedia":TDV.Tour.Script.getPlayListItemByMedia,"_getObjectsByTags":TDV.Tour.Script._getObjectsByTags,"existsKey":TDV.Tour.Script.existsKey,"getStateTextToSpeech":TDV.Tour.Script.getStateTextToSpeech,"registerKey":TDV.Tour.Script.registerKey,"fixTogglePlayPauseButton":TDV.Tour.Script.fixTogglePlayPauseButton,"playGlobalAudioWhilePlayActiveMedia":TDV.Tour.Script.playGlobalAudioWhilePlayActiveMedia,"takeScreenshot":TDV.Tour.Script.takeScreenshot,"init":TDV.Tour.Script.init,"_initTwinsViewer":TDV.Tour.Script._initTwinsViewer,"historyGoBack":TDV.Tour.Script.historyGoBack,"executeAudioAction":TDV.Tour.Script.executeAudioAction,"setOverlayBehaviour":TDV.Tour.Script.setOverlayBehaviour,"playGlobalAudioWhilePlay":TDV.Tour.Script.playGlobalAudioWhilePlay,"getAudioByTags":TDV.Tour.Script.getAudioByTags,"quizShowScore":TDV.Tour.Script.quizShowScore,"getOverlaysByGroupname":TDV.Tour.Script.getOverlaysByGroupname,"quizPauseTimer":TDV.Tour.Script.quizPauseTimer,"showPopupPanoramaOverlay":TDV.Tour.Script.showPopupPanoramaOverlay,"quizShowTimeout":TDV.Tour.Script.quizShowTimeout,"getCurrentPlayerWithMedia":TDV.Tour.Script.getCurrentPlayerWithMedia,"sendAnalyticsData":TDV.Tour.Script.sendAnalyticsData,"setStartTimeVideoSync":TDV.Tour.Script.setStartTimeVideoSync,"disableVR":TDV.Tour.Script.disableVR,"_initItemWithComps":TDV.Tour.Script._initItemWithComps,"triggerOverlay":TDV.Tour.Script.triggerOverlay,"changeBackgroundWhilePlay":TDV.Tour.Script.changeBackgroundWhilePlay,"getCurrentPlayers":TDV.Tour.Script.getCurrentPlayers,"executeAudioActionByTags":TDV.Tour.Script.executeAudioActionByTags,"isCardboardViewMode":TDV.Tour.Script.isCardboardViewMode,"cleanSelectedMeasurements":TDV.Tour.Script.cleanSelectedMeasurements,"getMediaByName":TDV.Tour.Script.getMediaByName,"showPopupPanoramaVideoOverlay":TDV.Tour.Script.showPopupPanoramaVideoOverlay,"changeOpacityWhilePlay":TDV.Tour.Script.changeOpacityWhilePlay,"createTween":TDV.Tour.Script.createTween,"createTweenModel3D":TDV.Tour.Script.createTweenModel3D,"unregisterKey":TDV.Tour.Script.unregisterKey,"showWindow":TDV.Tour.Script.showWindow,"setMainMediaByIndex":TDV.Tour.Script.setMainMediaByIndex,"getPlayListWithItem":TDV.Tour.Script.getPlayListWithItem,"skip3DTransitionOnce":TDV.Tour.Script.skip3DTransitionOnce,"quizStart":TDV.Tour.Script.quizStart,"setObjectsVisibility":TDV.Tour.Script.setObjectsVisibility,"toggleMeasurementsVisibility":TDV.Tour.Script.toggleMeasurementsVisibility,"copyToClipboard":TDV.Tour.Script.copyToClipboard,"playGlobalAudio":TDV.Tour.Script.playGlobalAudio,"changePlayListWithSameSpot":TDV.Tour.Script.changePlayListWithSameSpot,"getGlobalAudio":TDV.Tour.Script.getGlobalAudio,"setMeasurementsVisibility":TDV.Tour.Script.setMeasurementsVisibility,"historyGoForward":TDV.Tour.Script.historyGoForward,"pauseGlobalAudios":TDV.Tour.Script.pauseGlobalAudios,"getMediaByTags":TDV.Tour.Script.getMediaByTags,"resumePlayers":TDV.Tour.Script.resumePlayers,"getPanoramaOverlaysByTags":TDV.Tour.Script.getPanoramaOverlaysByTags,"pauseGlobalAudiosWhilePlayItem":TDV.Tour.Script.pauseGlobalAudiosWhilePlayItem,"getComponentByName":TDV.Tour.Script.getComponentByName,"isPanorama":TDV.Tour.Script.isPanorama,"setDirectionalPanoramaAudio":TDV.Tour.Script.setDirectionalPanoramaAudio,"setPlayListSelectedIndex":TDV.Tour.Script.setPlayListSelectedIndex,"setOverlaysVisibility":TDV.Tour.Script.setOverlaysVisibility,"getFirstPlayListWithMedia":TDV.Tour.Script.getFirstPlayListWithMedia,"setMediaBehaviour":TDV.Tour.Script.setMediaBehaviour,"executeJS":TDV.Tour.Script.executeJS,"cloneBindings":TDV.Tour.Script.cloneBindings,"getMediaHeight":TDV.Tour.Script.getMediaHeight,"setComponentsVisibilityByTags":TDV.Tour.Script.setComponentsVisibilityByTags,"startModel3DWithCameraSpot":TDV.Tour.Script.startModel3DWithCameraSpot,"startPanoramaWithCamera":TDV.Tour.Script.startPanoramaWithCamera,"setModel3DCameraWithCurrentSpot":TDV.Tour.Script.setModel3DCameraWithCurrentSpot,"setPanoramaCameraWithSpot":TDV.Tour.Script.setPanoramaCameraWithSpot,"setObjectsVisibilityByID":TDV.Tour.Script.setObjectsVisibilityByID,"quizResumeTimer":TDV.Tour.Script.quizResumeTimer,"getComponentsByTags":TDV.Tour.Script.getComponentsByTags,"updateIndexGlobalZoomImage":TDV.Tour.Script.updateIndexGlobalZoomImage,"updateVideoCues":TDV.Tour.Script.updateVideoCues,"quizFinish":TDV.Tour.Script.quizFinish,"openEmbeddedPDF":TDV.Tour.Script.openEmbeddedPDF,"restartTourWithoutInteraction":TDV.Tour.Script.restartTourWithoutInteraction,"getOverlaysByTags":TDV.Tour.Script.getOverlaysByTags,"setMeasurementUnits":TDV.Tour.Script.setMeasurementUnits,"stopAndGoCamera":TDV.Tour.Script.stopAndGoCamera,"downloadFile":TDV.Tour.Script.downloadFile,"textToSpeech":TDV.Tour.Script.textToSpeech,"shareSocial":TDV.Tour.Script.shareSocial,"getMediaFromPlayer":TDV.Tour.Script.getMediaFromPlayer,"htmlToPlainText":TDV.Tour.Script.htmlToPlainText,"getActiveMediaWithViewer":TDV.Tour.Script.getActiveMediaWithViewer,"initAnalytics":TDV.Tour.Script.initAnalytics,"getPlayListItemIndexByMedia":TDV.Tour.Script.getPlayListItemIndexByMedia,"syncPlaylists":TDV.Tour.Script.syncPlaylists,"setComponentVisibility":TDV.Tour.Script.setComponentVisibility,"translate":TDV.Tour.Script.translate,"cloneGeneric":TDV.Tour.Script.cloneGeneric,"quizShowQuestion":TDV.Tour.Script.quizShowQuestion,"stopTextToSpeech":TDV.Tour.Script.stopTextToSpeech,"toggleVR":TDV.Tour.Script.toggleVR,"toggleTextToSpeechComponent":TDV.Tour.Script.toggleTextToSpeechComponent,"setCameraSameSpotAsMedia":TDV.Tour.Script.setCameraSameSpotAsMedia,"startPanoramaWithModel":TDV.Tour.Script.startPanoramaWithModel,"setValue":TDV.Tour.Script.setValue,"setSurfaceSelectionHotspotMode":TDV.Tour.Script.setSurfaceSelectionHotspotMode,"resumeGlobalAudios":TDV.Tour.Script.resumeGlobalAudios},"layout":"absolute","id":"rootPlayer","defaultMenu":["fullscreen","mute","rotation"],"data":{"displayTooltipInTouchScreens":true,"defaultLocale":"en","history":{},"locales":{"en":"locale/en.txt"},"textToSpeechConfig":{"pitch":1,"speechOnTooltip":false,"speechOnInfoWindow":false,"stopBackgroundAudio":false,"volume":1,"rate":1,"speechOnQuizQuestion":false},"name":"Player485"},"backgroundColor":["#FFFFFF"],"minHeight":0,"start":"this.init()","hash": "fd88b25421b6fbefe2c2a52449d587988a4c844c8d85d7dbe321a461d11705ba", "definitions": [{"hfovMin":"150%","hfovMax":130,"vfov":180,"data":{"label":"test1"},"id":"panorama_B6CB349A_B8C6_70EF_41BB_38D7C9F0A465","hfov":360,"label":trans('panorama_B6CB349A_B8C6_70EF_41BB_38D7C9F0A465.label'),"thumbnailUrl":"media/panorama_B6CB349A_B8C6_70EF_41BB_38D7C9F0A465_t.webp","frames":[{"thumbnailUrl":"media/panorama_B6CB349A_B8C6_70EF_41BB_38D7C9F0A465_t.webp","cube":{"levels":[{"colCount":12,"height":1024,"url":"media/panorama_B6CB349A_B8C6_70EF_41BB_38D7C9F0A465_0/{face}/0/{row}_{column}.webp","tags":"ondemand","rowCount":2,"width":6144,"class":"TiledImageResourceLevel"},{"colCount":6,"height":512,"url":"media/panorama_B6CB349A_B8C6_70EF_41BB_38D7C9F0A465_0/{face}/1/{row}_{column}.webp","tags":["ondemand","preload"],"rowCount":1,"width":3072,"class":"TiledImageResourceLevel"}],"class":"ImageResource"},"class":"CubicPanoramaFrame"}],"class":"Panorama"},{"id":"mainPlayList","items":["this.PanoramaPlayListItem_AA8774FD_B8C6_5025_41C2_F6050264B87D","this.PanoramaPlayListItem_AA8744FD_B8C6_5025_41E4_6E8CB9EFF3E1"],"class":"PlayList"},{"paddingRight":0,"horizontalAlign":"center","rollOverShadow":false,"layout":"horizontal","paddingTop":0,"pressedBackgroundColor":["#000000"],"id":"Button_A843F391_B8CB_D0FD_41BA_F0AED6DEB559","buttonGroup":"botton","paddingBottom":0,"fontSize":18,"left":"0.03%","backgroundColor":["#000000"],"fontStyle":"italic","tabIndex":0,"verticalAlign":"middle","minHeight":1,"data":{"name":"Button house info"},"minWidth":1,"fontFamily":"Oswald","class":"Button","backgroundColorRatios":[0],"mode":"toggle","rollOverBackgroundOpacity":0.8,"rollOverBackgroundColor":["#FF361B"],"top":"44.89%","pressedBackgroundColorRatios":[0],"width":120,"rollOverBackgroundColorRatios":[0],"fontColor":"#FFFFFF","propagateClick":false,"height":40,"pressedBackgroundOpacity":1,"iconWidth":0,"iconHeight":0,"paddingLeft":0,"borderColor":"#000000","click":"this.setPanoramaCameraWithSpot(this.mainPlayList, this.PanoramaPlayListItem_AA8774FD_B8C6_5025_41C2_F6050264B87D, 91.19521912350598, 3.9543509272467694, NaN || TDV.Player.DEFAULT_PANORAMA_HFOV); this.setPlayListSelectedIndex(this.mainPlayList, 0)","backgroundOpacity":0,"label":trans('Button_A843F391_B8CB_D0FD_41BA_F0AED6DEB559.label')},{"mouseControlMode":"drag_rotation","aaEnabled":true,"arrowKeysAction":"translate","keepModel3DLoadedWithoutLocation":true,"displayPlaybackBar":true,"id":"MainViewerPanoramaPlayer","viewerArea":"this.MainViewer","touchControlMode":"drag_rotation","class":"PanoramaPlayer"},{"paddingRight":0,"horizontalAlign":"center","rollOverShadow":false,"layout":"horizontal","paddingTop":0,"pressedBackgroundColor":["#000000"],"id":"Button_A8F1F33A_B8C9_F02F_41C8_70E7452F76AC","paddingBottom":0,"fontSize":18,"left":"0.03%","backgroundColor":["#000000"],"fontStyle":"italic","tabIndex":0,"verticalAlign":"middle","minHeight":1,"data":{"name":"Button house info"},"minWidth":1,"fontFamily":"Oswald","class":"Button","backgroundColorRatios":[0],"mode":"toggle","rollOverBackgroundOpacity":0.8,"rollOverBackgroundColor":["#FF361B"],"pressedBackgroundColorRatios":[0],"bottom":"41.65%","width":120,"rollOverBackgroundColorRatios":[0],"fontColor":"#FFFFFF","propagateClick":false,"height":40,"pressedBackgroundOpacity":1,"iconWidth":0,"paddingLeft":0,"borderColor":"#000000","click":"this.setPanoramaCameraWithSpot(this.mainPlayList, this.PanoramaPlayListItem_AA8744FD_B8C6_5025_41E4_6E8CB9EFF3E1, 0, 0, NaN || TDV.Player.DEFAULT_PANORAMA_HFOV); this.setPlayListSelectedIndex(this.mainPlayList, 1)","backgroundOpacity":0,"iconHeight":0,"label":trans('Button_A8F1F33A_B8C9_F02F_41C8_70E7452F76AC.label')},{"initialSequence":"this.sequence_B3647EBD_B8C6_7025_41A8_746457564728","id":"panorama_B6CB349A_B8C6_70EF_41BB_38D7C9F0A465_camera","initialPosition":{"pitch":0,"yaw":0,"class":"PanoramaCameraPosition"},"enterPointingToHorizon":true,"class":"PanoramaCamera"},{"initialSequence":"this.sequence_B5737737_B8C6_D025_41B5_A16DB3E865BD","id":"panorama_B53E741F_B8C6_D7E6_41E2_2F8D688EF492_camera","initialPosition":{"pitch":3.95,"yaw":91.2,"class":"PanoramaCameraPosition"},"enterPointingToHorizon":true,"class":"PanoramaCamera"},{"toolTipFontSize":"1.11vmin","subtitlesTextShadowOpacity":1,"vrPointerSelectionTime":2000,"playbackBarHeadBorderRadius":0,"progressBorderColor":"#000000","vrThumbstickRotationStep":20,"subtitlesBorderColor":"#FFFFFF","left":0,"playbackBarHeadBackgroundColor":["#111111","#666666"],"toolTipBorderColor":"#767676","subtitlesFontFamily":"Arial","surfaceReticleSelectionColor":"#FFFFFF","progressBarBackgroundColor":["#3399FF"],"playbackBarBottom":5,"toolTipTextShadowColor":"#000000","playbackBarBorderSize":0,"playbackBarHeadBorderColor":"#000000","progressBackgroundColor":["#000000"],"toolTipShadowColor":"#333138","progressBottom":10,"subtitlesTextShadowHorizontalLength":1,"playbackBarBackgroundColor":["#FFFFFF"],"playbackBarHeight":10,"data":{"name":"Main Viewer"},"vrPointerColor":"#FFFFFF","subtitlesBottom":50,"subtitlesTextShadowVerticalLength":1,"propagateClick":false,"progressBorderSize":0,"progressBarBorderSize":0,"progressHeight":2,"progressBarBorderRadius":2,"playbackBarHeadWidth":6,"playbackBarProgressBorderSize":0,"subtitlesFontColor":"#FFFFFF","playbackBarBackgroundColorDirection":"vertical","toolTipFontColor":"#606060","playbackBarRight":0,"subtitlesGap":0,"subtitlesTop":0,"toolTipPaddingBottom":4,"playbackBarProgressBorderRadius":0,"progressBackgroundColorRatios":[0],"id":"MainViewer","progressBorderRadius":2,"playbackBarProgressBackgroundColor":["#3399FF"],"progressRight":"33%","progressLeft":"33%","playbackBarHeadShadowOpacity":0.7,"subtitlesBackgroundColor":"#000000","progressOpacity":0.7,"subtitlesTextShadowColor":"#000000","minHeight":50,"playbackBarHeadShadowBlurRadius":3,"minWidth":100,"progressBarBorderColor":"#000000","progressBarBackgroundColorDirection":"horizontal","toolTipPaddingLeft":6,"class":"ViewerArea","playbackBarHeadHeight":15,"surfaceReticleColor":"#FFFFFF","playbackBarProgressBackgroundColorRatios":[0],"toolTipBackgroundColor":"#F6F6F6","progressBarBackgroundColorRatios":[0],"playbackBarHeadBackgroundColorRatios":[0,1],"playbackBarLeft":0,"vrPointerSelectionColor":"#FF6600","playbackBarBackgroundOpacity":1,"top":0,"width":"100%","playbackBarHeadShadow":true,"playbackBarBorderColor":"#FFFFFF","playbackBarHeadBorderSize":0,"toolTipPaddingTop":4,"playbackBarHeadShadowColor":"#000000","playbackBarBorderRadius":0,"firstTransitionDuration":0,"toolTipPaddingRight":6,"playbackBarProgressBorderColor":"#000000","height":"100%","subtitlesFontSize":"3vmin","subtitlesBackgroundOpacity":0.2,"toolTipFontFamily":"Arial"},{"hfovMin":"150%","hfovMax":130,"vfov":180,"data":{"label":"DayEnvironmentHDRI046_4K_TONEMAPPED"},"id":"panorama_B53E741F_B8C6_D7E6_41E2_2F8D688EF492","hfov":360,"label":trans('panorama_B53E741F_B8C6_D7E6_41E2_2F8D688EF492.label'),"thumbnailUrl":"media/panorama_B53E741F_B8C6_D7E6_41E2_2F8D688EF492_t.webp","frames":[{"thumbnailUrl":"media/panorama_B53E741F_B8C6_D7E6_41E2_2F8D688EF492_t.webp","cube":{"levels":[{"colCount":18,"height":1536,"url":"media/panorama_B53E741F_B8C6_D7E6_41E2_2F8D688EF492_0/{face}/0/{row}_{column}.webp","tags":"ondemand","rowCount":3,"width":9216,"class":"TiledImageResourceLevel"},{"colCount":12,"height":1024,"url":"media/panorama_B53E741F_B8C6_D7E6_41E2_2F8D688EF492_0/{face}/1/{row}_{column}.webp","tags":"ondemand","rowCount":2,"width":6144,"class":"TiledImageResourceLevel"},{"colCount":6,"height":512,"url":"media/panorama_B53E741F_B8C6_D7E6_41E2_2F8D688EF492_0/{face}/2/{row}_{column}.webp","tags":["ondemand","preload"],"rowCount":1,"width":3072,"class":"TiledImageResourceLevel"}],"class":"ImageResource"},"class":"CubicPanoramaFrame"}],"class":"Panorama"},{"camera":"this.panorama_B53E741F_B8C6_D7E6_41E2_2F8D688EF492_camera","media":"this.panorama_B53E741F_B8C6_D7E6_41E2_2F8D688EF492","player":"this.MainViewerPanoramaPlayer","id":"PanoramaPlayListItem_AA8774FD_B8C6_5025_41C2_F6050264B87D","begin":"this.setEndToItemIndex(this.mainPlayList, 0, 1)","class":"PanoramaPlayListItem"},{"camera":"this.panorama_B6CB349A_B8C6_70EF_41BB_38D7C9F0A465_camera","media":"this.panorama_B6CB349A_B8C6_70EF_41BB_38D7C9F0A465","end":"this.trigger('tourEnded')","player":"this.MainViewerPanoramaPlayer","id":"PanoramaPlayListItem_AA8744FD_B8C6_5025_41E4_6E8CB9EFF3E1","begin":"this.setEndToItemIndex(this.mainPlayList, 1, 0)","class":"PanoramaPlayListItem"},{"id":"sequence_B3647EBD_B8C6_7025_41A8_746457564728","movements":[{"yawSpeed":7.96,"yawDelta":18.5,"class":"DistancePanoramaCameraMovement","easing":"cubic_in"},{"yawSpeed":7.96,"yawDelta":323,"class":"DistancePanoramaCameraMovement"},{"yawSpeed":7.96,"yawDelta":18.5,"class":"DistancePanoramaCameraMovement","easing":"cubic_out"}],"class":"PanoramaCameraSequence"},{"id":"sequence_B5737737_B8C6_D025_41B5_A16DB3E865BD","movements":[{"yawSpeed":7.96,"yawDelta":18.5,"class":"DistancePanoramaCameraMovement","easing":"cubic_in"},{"yawSpeed":7.96,"yawDelta":323,"class":"DistancePanoramaCameraMovement"},{"yawSpeed":7.96,"yawDelta":18.5,"class":"DistancePanoramaCameraMovement","easing":"cubic_out"}],"class":"PanoramaCameraSequence"}],"gap":10,"minWidth":0,"class":"Player","backgroundColorRatios":[0],"scrollBarMargin":2,"width":"100%","propagateClick":false,"height":"100%","watermark":false,"scrollBarColor":"#000000"};
if (script['data'] == undefined)
    script['data'] = {};
script['data']['translateObjs'] = translateObjs, script['data']['createQuizConfig'] = function () {
    var a = {};
    return this['get']('data')['translateObjs'] = translateObjs, a;
}, TDV['PlayerAPI']['defineScript'](script);
//# sourceMappingURL=script_device.js.map
})();
//Generated with v2025.1.36, Wed Mar 4 2026
//