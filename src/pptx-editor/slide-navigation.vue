<template>
    <div class="control-pane">
        <div class="col-lg-9 col-md-9 col-sm-12 control-section">
            <ejs-pptxeditor
                ref="editor"
                id="container"
                documentPath="https://cdn.syncfusion.com/content/pptxeditor/Sample.pptx"
                :documentLoad="sync"
                :slideChange="sync">
            </ejs-pptxeditor>
        </div>
        <div class="col-lg-3 col-md-3 col-sm-12 property-section">
            <div class="property-panel-header">Slide Navigation</div>
            <div class="slide-nav-panel" style="display: flex; align-items: center; gap: 8px; padding-top: 10px;">
                <span class="nav-separator" aria-hidden="true"></span>
                <button type="button" aria-label="First slide" title="First slide"
                    class="nav-icon-btn"
                    :style="{ cursor: (total < 1 || current <= 1) ? 'default' : 'pointer' }"
                    :disabled="total < 1 || current <= 1" @click="goTo(1)">
                    <span class="e-icons e-first-page"></span>
                </button>
                <button type="button" aria-label="Previous slide" title="Previous slide"
                    class="nav-icon-btn"
                    :style="{ cursor: (total < 1 || current <= 1) ? 'default' : 'pointer' }"
                    :disabled="total < 1 || current <= 1" @click="goTo(current - 1)">
                    <span class="e-icons e-chevron-left"></span>
                </button>
                <button type="button" aria-label="Next slide" title="Next slide"
                    class="nav-icon-btn"
                    :style="{ cursor: (total < 1 || current >= total) ? 'default' : 'pointer' }"
                    :disabled="total < 1 || current >= total" @click="goTo(current + 1)">
                    <span class="e-icons e-chevron-right"></span>
                </button>
                <button type="button" aria-label="Last slide" title="Last slide"
                    class="nav-icon-btn"
                    :style="{ cursor: (total < 1 || current >= total) ? 'default' : 'pointer' }"
                    :disabled="total < 1 || current >= total" @click="goTo(total)">
                    <span class="e-icons e-last-page"></span>
                </button>
                <span class="nav-separator" aria-hidden="true"></span>
                <input type="text" inputMode="numeric" class="e-input nav-input" aria-label="Slide number"
                    :disabled="total < 1"
                    :value="inputValue"
                    @input="inputValue = $event.target.value"
                    @keydown="onKeyDown"
                    @blur="goTo(parseInt(inputValue, 10))" />
                <span style="font-size: 14px; color: #495057; white-space: nowrap;">of {{total}}</span>
                <span class="nav-separator" aria-hidden="true"></span>
            </div>
        </div>
        <div id="action-description">
            <p>This example demonstrates how to navigate PowerPoint presentation slides programmatically using navigation controls and direct slide number input.</p>
        </div>
        <div id="description">
                <p>
        This example demonstrates how to navigate between slides in the PowerPoint presentation using navigation controls or by entering a specific slide number. Use the first, previous, next, and last buttons to move across slides, or type a slide number directly in the input box and press Enter. The current slide position and total slide count update automatically as you move through the presentation. Any entered slide number that exceeds the total count or falls below the first slide will be clamped to the nearest valid slide boundary.
    </p>
    <p><strong>Key Features</strong></p>
    <ul>
        <li>Initialize slide count and navigation values upon presentation loading through the <code>DocumentLoad</code> event.</li>
        <li>Retrieve the total slide count using the <code>SlideCount</code> property to set boundaries and display the presentation size.</li>
        <li>Navigate directly to any slide by passing a zero-based slide index to the <code>GoToSlide</code> method.</li>
        <li>Track the current slide position and update navigation state using the <code>SlideIndex</code> property.</li>
        <li>Detect active slide changes dynamically using the <code>SlideChange</code> event to keep navigation controls synchronized.</li>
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
 * Slide Navigation PPTX editor sample
 */
export default {
    name: 'pptx-editor-slide-navigation',
    components: {
        'ejs-pptxeditor': PptxEditorComponent
    },    
    provide: {
        pptxeditor: [Toolbar, ThumbnailView, Magnification, Navigation, Print, SlideShow, Editor]
    },
    data() {
        return {
            current: 1,
            total: 0,
            inputValue: '1'
        };
    },
    methods: {
        sync() {
            const editor = this.$refs.editor?.ej2Instances || this.$refs.editor;
            if (!editor) { return; }
            const current = editor.slideIndex + 1;
            this.total = editor.slideCount;
            this.current = current;
            this.inputValue = String(current);
        },
        goTo(slideNumber) {
            const editor = this.$refs.editor?.ej2Instances || this.$refs.editor;
            if (!editor || editor.slideCount < 1 || isNaN(slideNumber)) {
                this.sync();
                return;
            }
            const clamped = Math.min(Math.max(Math.trunc(slideNumber), 1), editor.slideCount);
            editor.goToSlide(clamped - 1);
            this.sync();
        },
        onKeyDown(event) {
            if (event.key === 'Enter') {
                this.goTo(parseInt(this.inputValue, 10));
            }
        }
    }
};
</script>

<style>
.slide-nav-panel .e-icons.e-first-page:before {
    content: "\e833";
}
.slide-nav-panel .e-icons.e-chevron-left:before {
    content: "\e765";
}
.slide-nav-panel .e-icons.e-chevron-right:before {
    content: "\e748";
}
.slide-nav-panel .e-icons.e-last-page:before {
    content: "\e818";
}
.slide-nav-panel button:disabled .e-icons {
    color: #adb5bd;
}
.slide-nav-panel .nav-separator {
    display: inline-block;
    width: 1px;
    height: 24px;
    background-color: #e5e7eb;
    flex-shrink: 0;
}
.slide-nav-panel .nav-icon-btn {
    width: 28px;
    height: 28px;
    padding: 0;
    border: none;
    background-color: transparent;
    color: #495057;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    outline: none;
    font-size: 14px;
}
.slide-nav-panel .nav-input {
    width: 40px;
    height: 26px;
    line-height: 24px;
    text-align: center;
    border: 1px solid #ced4da;
    border-radius: 4px;
    background-color: #ffffff;
    color: #212529;
    font-size: 13px;
    padding: 0 2px;
    box-sizing: border-box;
}
</style>
