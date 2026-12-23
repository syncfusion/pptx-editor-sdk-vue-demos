<template>
    <div class="control-pane">
        <div class="control-section">
            <ejs-pptxeditor
                ref="editor"
                id="container"
                documentPath="https://cdn.syncfusion.com/content/pptxeditor/Sample.pptx"
                :documentLoad="onDocumentLoad">
            </ejs-pptxeditor>
        </div>
        <div id="action-description">
            <p>This example demonstrates how to view and edit slide notes in the PPTX Editor using the Notes pane, which is displayed by default when the presentation is loaded.</p>
        </div>
        <div id="description">
            <p>This example demonstrates editing slide notes in the <strong>Notes Pane</strong>. The Editor module is enabled, and the Notes pane is displayed automatically when the presentation loads. Select a slide and edit its speaker notes directly below the slide.</p>

            <p><strong>Key Features</strong></p>
            <ul>
                <li>Enable notes editing by injecting the <strong>Editor</strong> module.</li>
                <li>Notes pane is displayed by default when the presentation loads.</li>
                <li>Edit speaker notes for the selected slide.</li>
                <li>Show or hide the Notes pane programmatically using <code>editor.show()</code> and <code>editor.hide()</code>.</li>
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

/**
 * Notes Editing PPTX editor sample
 */
export default {
    name: 'pptx-editor-notes-editing',
    components: {
        'ejs-pptxeditor': PptxEditorComponent
    },
    provide: {
        pptxeditor: [Toolbar, ThumbnailView, Magnification, Navigation, Print, SlideShow, Editor]
    },
    methods: {
        onDocumentLoad() {
            const editor = this.$refs.editor?.ej2Instances || this.$refs.editor;
            if (editor) { setTimeout(() => editor.showNotes()); }
        }
    }
};
</script>
