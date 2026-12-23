import PPTXEditordefault from './pptx-editor/default.vue'; 
import PPTXEditorribboncustomization from './pptx-editor/ribbon-customization.vue'; 
import PPTXEditorslidenavigation from './pptx-editor/slide-navigation.vue'; 
import PPTXEditorslideshowview from './pptx-editor/slide-show-view.vue'; 
import PPTXEditorslidepresenterview from './pptx-editor/slide-presenter-view.vue'; 
import PPTXEditordocumentlist from './pptx-editor/document-list.vue'; 
import PPTXEditornotesediting from './pptx-editor/notes-editing.vue'; 
import PPTXEditorparagraphformatting from './pptx-editor/paragraph-formatting.vue'; 
import PPTXEditorshapes from './pptx-editor/shapes.vue'; 
import PPTXEditorviewonly from './pptx-editor/view-only.vue'; 
export default [{path: '/', redirect: '/tailwind3/pptx-editor/default.html'},{ path: '/:theme/pptx-editor/default.html', component: PPTXEditordefault, meta: {"eCompName":"PPTX Editor","eSampleName":"Default Functionalities","eCategoryName":"PPTX Editor"} }
,{ path: '/:theme/pptx-editor/ribbon-customization.html', component: PPTXEditorribboncustomization, meta: {"eCompName":"PPTX Editor","eSampleName":"Ribbon Customization","eCategoryName":"Customization"} }
,{ path: '/:theme/pptx-editor/slide-navigation.html', component: PPTXEditorslidenavigation, meta: {"eCompName":"PPTX Editor","eSampleName":"Slide Navigation","eCategoryName":"Navigation"} }
,{ path: '/:theme/pptx-editor/slide-show-view.html', component: PPTXEditorslideshowview, meta: {"eCompName":"PPTX Editor","eSampleName":"SlideShow View","eCategoryName":"View"} }
,{ path: '/:theme/pptx-editor/slide-presenter-view.html', component: PPTXEditorslidepresenterview, meta: {"eCompName":"PPTX Editor","eSampleName":"Presenter View","eCategoryName":"View"} }
,{ path: '/:theme/pptx-editor/document-list.html', component: PPTXEditordocumentlist, meta: {"eCompName":"PPTX Editor","eSampleName":"Document List","eCategoryName":"File Management"} }
,{ path: '/:theme/pptx-editor/notes-editing.html', component: PPTXEditornotesediting, meta: {"eCompName":"PPTX Editor","eSampleName":"Notes Editing","eCategoryName":"Editing Features"} }
,{ path: '/:theme/pptx-editor/paragraph-formatting.html', component: PPTXEditorparagraphformatting, meta: {"eCompName":"PPTX Editor","eSampleName":"Paragraph Formatting","eCategoryName":"Editing Features"} }
,{ path: '/:theme/pptx-editor/shapes.html', component: PPTXEditorshapes, meta: {"eCompName":"PPTX Editor","eSampleName":"Shapes","eCategoryName":"Editing Features"} }
,{ path: '/:theme/pptx-editor/view-only.html', component: PPTXEditorviewonly, meta: {"eCompName":"PPTX Editor","eSampleName":"View Only","eCategoryName":"View Only"} }
];