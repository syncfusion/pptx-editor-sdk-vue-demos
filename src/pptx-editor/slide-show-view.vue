<template>
    <div class="control-pane">
        <div class="col-lg-12 control-section">
            <div id="view-host" ref="host" class="view-host" style="position: relative; height: 600px; overflow: hidden;">
                <ejs-pptxeditor
                    ref="editor"
                    id="container"
                    height="100%"
                    documentPath="https://cdn.syncfusion.com/content/pptxeditor/Sample.pptx"
                    :documentLoad="startView">
                </ejs-pptxeditor>
            </div>
        </div>
        <div id="action-description">
            <p>This example demonstrates how to run the slide show inside the presentation area, without occupying the entire browser window.</p>
        </div>
        <div id="description">
                <p>
        This sample demonstrates launching the <strong>SlideShow View</strong> within the presentation area. When opened, the presentation loads automatically and starts the slide show from the first slide while preserving the existing sample layout.
    </p>
    <p><strong>Key Features</strong></p>
    <ul>
        <li>Launch Slide Show from the <strong>View</strong> section.</li>
        <li>Hosted inside the presentation area instead of the full browser window.</li>
        <li>Existing sample layout remains visible.</li>
        <li>Responsive rendering adapts to the available presentation area size.</li>
        <li>Start the slide show programmatically using <code>StartSlideShowFromBeginning()</code>.</li>
    </ul>

            <p><strong>Documentation Links</strong></p>
            <ul>
                <li>
                    <p style="display: block">
                        <a target="_blank" href="https://help.syncfusion.com/document-processing/powerpoint/pptx-editor/overview">Getting Started</a>
                    </p>
                </li>
            </ul>
        </div>
    </div>
</template>

<script>
import {
    PptxEditorComponent,
    Toolbar,
    ThumbnailView,
    Magnification,
    Navigation,
    Print,
    SlideShow,
    Editor
} from '@syncfusion/ej2-vue-pptxeditor';

/**
 * SlideShow View PPTX editor sample
 */
export default {
    name: 'pptx-editor-slide-show-view',
    components: {
        'ejs-pptxeditor': PptxEditorComponent
    },
    provide: {
        pptxeditor: [Toolbar, ThumbnailView, Magnification, Navigation, Print, SlideShow, Editor]
    },
    methods: {
        startView() {
            const editor = this.$refs.editor?.ej2Instances || this.$refs.editor;
            const host = this.$refs.host;
            if (!editor || !host) { return; }
            const proto = Element.prototype;
            const requestFullscreen = proto.requestFullscreen;
            const webkitRequestFullscreen = proto.webkitRequestFullscreen;
            proto.requestFullscreen = () => Promise.resolve();
            proto.webkitRequestFullscreen = undefined;
            try {
                editor.startSlideShowFromBeginning();
            } finally {
                proto.requestFullscreen = requestFullscreen;
                proto.webkitRequestFullscreen = webkitRequestFullscreen;
            }
            const overlay = document.body.querySelector(':scope > .ej2-pptx-slideshow');
            if (overlay) {
                host.appendChild(overlay);
                window.dispatchEvent(new Event('resize'));
            }
        }
    }
};
</script>

<style>
.view-host .ej2-pptx-slideshow {
    position: absolute !important;
    inset: 0 !important;
    width: 100% !important;
    height: 100% !important;
}
</style>
