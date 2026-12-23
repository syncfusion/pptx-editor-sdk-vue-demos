<template>
    <div class="control-pane">
        <div class="col-lg-9 control-section">
            <ejs-pptxeditor
                ref="editor"
                id="container"
                :enableSlideDragAndDrop="enabled"
                documentPath="https://cdn.syncfusion.com/content/pptxeditor/Sample.pptx">
            </ejs-pptxeditor>
        </div>
        <div class="col-lg-3 property-section">
            <div class="property-panel-header">Slide Dragging</div>
            <div class="content-wrapper">
                <p>Enable or disable dragging slide thumbnails to reorder slides.</p>
            </div><br />
            <div class="content-wrapper">
                <ejs-checkbox id="enableSlideDragAndDrop" title="Enable/Disable slide drag and drop" label="Enable SlideDragAndDrop" :checked="true" :change="onChange"></ejs-checkbox>
            </div>
        </div>
        <div id="action-description">
            <p>This example demonstrates enabling or disabling slide drag-and-drop through thumbnails to reorder slides in the PPTX Editor.</p>
        </div>
        <div id="description">
            <p>This example demonstrates reordering slides by dragging and dropping slide thumbnails in the thumbnail pane. The <code>enableSlideDragAndDrop</code> API can be used to enable or disable this behavior, and changes are applied immediately.</p>

            <p><strong>Key Features</strong></p>
            <ul>
                <li>Reorder slides by dragging slide thumbnails to a new position.</li>
                <li>Enable or disable drag-and-drop using the <code>enableSlideDragAndDrop</code> API.</li>
                <li>Apply changes instantly without reloading the presentation.</li>
                <li>Prevent accidental slide reordering by disabling drag-and-drop.</li>
            </ul>

            <p><strong>Documentation Links</strong></p>
            <ul>
                <li>
                    <p style="display: block">
                        <a target="_blank" rel="noopener noreferrer" href="https://help.syncfusion.com/document-processing/powerpoint/pptx-editor/overview">Getting Started</a>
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
import { CheckBoxComponent } from '@syncfusion/ej2-vue-buttons';

/**
 * Slide DragAndDrop PPTX editor sample
 */
export default {
    name: 'pptx-editor-slide-drag-and-drop',
    components: {
        'ejs-pptxeditor': PptxEditorComponent,
        'ejs-checkbox': CheckBoxComponent
    },
    provide: {
        pptxeditor: [Toolbar, ThumbnailView, Magnification, Navigation, Print, SlideShow, Editor]
    },
    data() {
        return { enabled: true };
    },
    methods: {
        onChange(args) {
            this.enabled = args.checked;
            const editor = this.$refs.editor.ej2Instances;
            editor.enableSlideDragAndDrop = args.checked;
            editor.dataBind();
        }
    }
};
</script>
