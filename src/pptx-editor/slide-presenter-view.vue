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
            <p>This example demonstrates how to open the presenter view inside the presentation area, without occupying the entire browser window.</p>
        </div>
        <div id="description">
                <p>
        This sample demonstrates launching the <strong>Presenter View</strong> within the presentation area. Presenter View is hosted inside the sample, allowing presentation delivery while keeping the existing sample layout visible.
    </p>
    <p><strong>Key Features</strong></p>
    <ul>
        <li>Launch Presenter View from the <strong>View</strong> section.</li>
        <li>Hosted inside the presentation area instead of the full browser window.</li>
        <li>Existing sample layout remains visible.</li>
        <li>Responsive rendering adapts to the available presentation area size.</li>
        <li>Start presenter mode programmatically using <code>StartPresenterView()</code>.</li>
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
 * Presenter View PPTX editor sample
 */
export default {
    name: 'pptx-editor-slide-presenter-view',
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
                editor.startPresenterView();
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
