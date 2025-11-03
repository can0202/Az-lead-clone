import { createRoot } from 'react-dom/client';
import React, {
  useState,
  useEffect,
  useRef,
  useMemo,
  Dispatch,
  SetStateAction,
} from 'react';
import { CKEditor } from '@ckeditor/ckeditor5-react';
import {
  ClassicEditor,
  Autoformat,
  AutoImage,
  Autosave,
  BlockQuote,
  Bold,
  CKBox,
  CKBoxImageEdit,
  CloudServices,
  Essentials,
  Heading,
  ImageBlock,
  ImageCaption,
  ImageInline,
  ImageInsert,
  ImageInsertViaUrl,
  ImageResize,
  ImageStyle,
  ImageTextAlternative,
  ImageToolbar,
  ImageUpload,
  Indent,
  IndentBlock,
  Italic,
  Link,
  LinkImage,
  List,
  ListProperties,
  MediaEmbed,
  Paragraph,
  PasteFromOffice,
  PictureEditing,
  Table,
  TableCaption,
  TableCellProperties,
  TableColumnResize,
  TableProperties,
  TableToolbar,
  TextTransformation,
  TodoList,
  Underline,
  Mention,
} from 'ckeditor5';

import 'ckeditor5/ckeditor5.css';

import { AttachmentType } from 'shared/constants/AppVariables';

import MentionItem from './MentionItem';
import styles from './style.module.scss';
import UploadAdapter from './UploadAdapter';

const LICENSE_KEY =
  'eyJhbGciOiJFUzI1NiJ9.eyJleHAiOjE3Mzk5MjMxOTksImp0aSI6ImM0ZjFhMTQ1LWIwMTMtNDEyZC1iYTkyLTc4MTAwNDgzYjlmYSIsInVzYWdlRW5kcG9pbnQiOiJodHRwczovL3Byb3h5LWV2ZW50LmNrZWRpdG9yLmNvbSIsImRpc3RyaWJ1dGlvbkNoYW5uZWwiOlsiY2xvdWQiLCJkcnVwYWwiLCJzaCJdLCJ3aGl0ZUxhYmVsIjp0cnVlLCJsaWNlbnNlVHlwZSI6InRyaWFsIiwiZmVhdHVyZXMiOlsiKiJdLCJ2YyI6IjJhYTQ2Y2ZiIn0.FWXGmiXdHa-l3fFPlV1BiLPTdC-HJGp4wk6SkumWnauWzF5ITDiAwyVYAUx3WIkJYvlEnm88rXlUGd_ADEj-Qg';

const CLOUD_SERVICES_TOKEN_URL =
  'https://en4l5ov9jxzn.cke-cs.com/token/dev/49a4b7fb5fc15208afa5a80337b4c53ecbb9f0028387afc2fcd5121b823a?limit=10';

export type EditorGlobalProps = {
  data: string;
  setData: Dispatch<SetStateAction<string>>;
  mentions?: Array<any>;
  uploadType?: AttachmentType;
  handleChangeEditor?: (data: string) => void;
  onUploadingImage?: (isUploading: boolean) => void;
  placeholder?: string | React.ReactNode;
  maxLength?: number;
};

function customItemRenderer(item) {
  const container = document.createElement('div');
  const mentionUI = React.cloneElement(<MentionItem item={item} />);
  const root = createRoot(container);
  root.render(mentionUI);

  return container;
}

export function MentionCustomization(editor) {
  editor.conversion.for('upcast').elementToAttribute({
    view: {
      name: 'a',
      key: 'data-mention',
      classes: 'mention',
      attributes: {
        href: true,
        'data-id': true,
      },
    },
    model: {
      key: 'mention',
      value: (viewItem) => {
        const mentionAttribute = editor.plugins
          .get('Mention')
          .toMentionAttribute(viewItem, {
            // Add any other properties that you need.
            link: viewItem.getAttribute('href'),
            employeeId: viewItem.getAttribute('data-id'),
          });

        return mentionAttribute;
      },
    },
    converterPriority: 'high',
  });
  editor.conversion.for('downcast').attributeToElement({
    model: 'mention',
    view: (modelAttributeValue, { writer }) => {
      // Do not convert empty attributes (lack of value means no mention).
      if (!modelAttributeValue) {
        return;
      }

      return writer.createAttributeElement(
        'a',
        {
          class: 'mention',
          'data-mention': modelAttributeValue.id,
          'data-id': modelAttributeValue.employeeId,
          href: modelAttributeValue.link,
          'tag-data': modelAttributeValue.value,
        },
        {
          // Make mention attribute to be wrapped by other attribute elements.
          priority: 20,
          // Prevent merging mentions together.
          id: modelAttributeValue.uid,
        },
      );
    },
    converterPriority: 'high',
  });
}

const EditorGlobal = (props: EditorGlobalProps) => {
  const {
    data,
    setData,
    mentions,
    placeholder,
    maxLength = 1500,
    uploadType,
    onUploadingImage,
    handleChangeEditor,
  } = props;
  const editorContainerRef = useRef(null);
  const editorRef = useRef(null);
  const [isLayoutReady, setIsLayoutReady] = useState(false);

  function MentionCustomization(editor) {
    editor.conversion.for('upcast').elementToAttribute({
      view: {
        name: 'a',
        key: 'data-mention',
        classes: 'mention',
        attributes: {
          href: true,
          'data-id': true,
        },
      },
      model: {
        key: 'mention',
        value: (viewItem) => {
          const mentionAttribute = editor.plugins
            .get('Mention')
            .toMentionAttribute(viewItem, {
              // Add any other properties that you need.
              link: viewItem.getAttribute('href'),
              employeeId: viewItem.getAttribute('data-id'),
            });

          return mentionAttribute;
        },
      },
      converterPriority: 'high',
    });
    editor.conversion.for('downcast').attributeToElement({
      model: 'mention',
      view: (modelAttributeValue, { writer }) => {
        // Do not convert empty attributes (lack of value means no mention).
        if (!modelAttributeValue) {
          return;
        }

        return writer.createAttributeElement(
          'a',
          {
            class: 'mention',
            'data-mention': modelAttributeValue.id,
            'data-id': modelAttributeValue.employeeId,
            href: modelAttributeValue.link,
            'tag-data': modelAttributeValue.value,
          },
          {
            // Make mention attribute to be wrapped by other attribute elements.
            priority: 20,
            // Prevent merging mentions together.
            id: modelAttributeValue.uid,
          },
        );
      },
      converterPriority: 'high',
    });
  }

  function CustomUploadAdapterPlugin(editor) {
    const uploadUrl =
      process.env.BASE_URL +
      `/az/attachments/me/upload/editor${uploadType ? `?type= ${uploadType}` : ''}`;
    editor.plugins.get('FileRepository').createUploadAdapter = (loader) => {
      return new UploadAdapter(loader, uploadUrl, onUploadingImage);
    };
  }

  function CharacterLimitPlugin(editor) {
    editor.editing.view.document.on(
      'beforeinput',
      (event, data) => {
        const content = editor.getData();

        // Lấy nội dung dạng text (loại bỏ HTML)
        const tempElement = document.createElement('div');
        tempElement.innerHTML = content;
        const textContent =
          tempElement.innerText || tempElement.textContent || '';

        // Nếu là thao tác nhập liệu (không phải xóa) và đã đạt giới hạn, chặn lại
        if (
          textContent.length >= maxLength &&
          ['insertText', 'insertFromPaste', 'insertFromDrop'].includes(
            data.inputType,
          )
        ) {
          event.stop(); // Ngăn nhập liệu
          moveCursorToEnd(editor); // Đưa con trỏ về cuối nội dung
        }
      },
      { priority: 'high' },
    );
  }

  // Hàm đưa con trỏ về cuối nội dung
  function moveCursorToEnd(editor) {
    editor.model.change((writer) => {
      const root = editor.model.document.getRoot();
      const range = writer.createRange(
        writer.createPositionAt(root, 'end'), // Đặt con trỏ ở cuối
      );
      writer.setSelection(range);
    });
  }

  const mentionsList = useMemo(() => {
    return mentions
      ? mentions.map((item: any) => ({
          id: `@${item.name ?? item?.phone} - ${item?.position?.name ?? ''} - ${item?.department?.name ?? ''}`,
          value: `${item.name}-${item.department?.name}-${item.position?.name}`,
          employeeId: `${item.code}`,
          ...item,
        }))
      : [];
  }, [mentions]);

  useEffect(() => {
    setIsLayoutReady(true);

    return () => setIsLayoutReady(false);
  }, []);

  const { editorConfig } = useMemo(() => {
    if (!isLayoutReady) {
      return {};
    }

    return {
      editorConfig: {
        toolbar: {
          items: [
            'heading',
            '|',
            'bold',
            'italic',
            'underline',
            '|',
            'link',
            'insertImage',
            'ckbox',
            'mediaEmbed',
            'insertTable',
            'blockQuote',
            '|',
            'bulletedList',
            'numberedList',
            'todoList',
            'outdent',
            'indent',
          ],
          shouldNotGroupWhenFull: false,
        },
        plugins: [
          Autoformat,
          AutoImage,
          Autosave,
          BlockQuote,
          Bold,
          CKBox,
          CKBoxImageEdit,
          CloudServices,
          Essentials,
          Heading,
          ImageBlock,
          ImageCaption,
          ImageInline,
          ImageInsert,
          ImageInsertViaUrl,
          ImageResize,
          ImageStyle,
          ImageTextAlternative,
          ImageToolbar,
          ImageUpload,
          Indent,
          IndentBlock,
          Italic,
          Link,
          LinkImage,
          List,
          ListProperties,
          MediaEmbed,
          Paragraph,
          PasteFromOffice,
          PictureEditing,
          Table,
          TableCaption,
          TableCellProperties,
          TableColumnResize,
          TableProperties,
          TableToolbar,
          TextTransformation,
          TodoList,
          Underline,
          Mention,
          MentionCustomization,
          CustomUploadAdapterPlugin,
          CharacterLimitPlugin,
        ],
        mention: {
          feeds: [
            {
              marker: '@',
              feed: mentionsList,
              minimumCharacters: 0,
              itemRenderer: customItemRenderer,
            },
          ],
        },
        mediaEmbed: {
          previewsInData: true, // Ensure that embedded media is displayed in the data model
        },
        cloudServices: {
          tokenUrl: CLOUD_SERVICES_TOKEN_URL,
        },
        heading: {
          options: [
            {
              model: 'paragraph',
              title: 'Paragraph',
              class: 'ck-heading_paragraph',
            },
            {
              model: 'heading1',
              view: 'h1',
              title: 'Heading 1',
              class: 'ck-heading_heading1',
            },
            {
              model: 'heading2',
              view: 'h2',
              title: 'Heading 2',
              class: 'ck-heading_heading2',
            },
            {
              model: 'heading3',
              view: 'h3',
              title: 'Heading 3',
              class: 'ck-heading_heading3',
            },
            {
              model: 'heading4',
              view: 'h4',
              title: 'Heading 4',
              class: 'ck-heading_heading4',
            },
            {
              model: 'heading5',
              view: 'h5',
              title: 'Heading 5',
              class: 'ck-heading_heading5',
            },
            {
              model: 'heading6',
              view: 'h6',
              title: 'Heading 6',
              class: 'ck-heading_heading6',
            },
          ],
        },
        image: {
          toolbar: [
            'toggleImageCaption',
            'imageTextAlternative',
            '|',
            'imageStyle:inline',
            'imageStyle:wrapText',
            'imageStyle:breakText',
            '|',
            'resizeImage',
            '|',
            'ckboxImageEdit',
          ],
        },
        licenseKey: 'GPL',
        link: {
          addTargetToExternalLinks: true,
          defaultProtocol: 'https://',
          decorators: {
            toggleDownloadable: {
              mode: 'manual',
              label: 'Downloadable',
              attributes: {
                download: 'file',
              },
            },
          },
        },
        list: {
          properties: {
            styles: true,
            startIndex: true,
            reversed: true,
          },
        },
        placeholder: placeholder,
        table: {
          contentToolbar: [
            'tableColumn',
            'tableRow',
            'mergeTableCells',
            'tableProperties',
            'tableCellProperties',
          ],
        },
      },
    };
  }, [isLayoutReady]);

  return (
    <div className="main-container">
      <div
        className="editor-container editor-container_classic-editor"
        ref={editorContainerRef}
      >
        <div className="editor-container__editor">
          <div ref={editorRef} className={styles.editor}>
            {editorConfig && (
              <CKEditor
                editor={ClassicEditor}
                config={editorConfig as any}
                data={data}
                onChange={(e, editor) => {
                  const content = editor.getData();
                  setData(content);
                  handleChangeEditor?.(content);
                }}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditorGlobal;
