import { useEffect , useState } from 'react';
import './App.css';
import { Button, Card, Form, Input } from 'antd';
import useFile from './zustand/useFile';
import moment from 'moment';
import { nanoid } from 'nanoid';

function App() {
  const [form] = Form.useForm();
  const [editable, setEditable ] = useState(null);

  const { files, setFile, updateFile, deleteFile } = useFile();

  const onFinish = (values) => {
    const fileData = {
      ...values,
      id: nanoid(),
      date: moment().format('YYYY-MM-DD hh:mm A'),
    };

    setFile(fileData);

    console.log('Submitted Data:', fileData);

    form.resetFields();
    setEditable(null);
  };

  useEffect(() => {
    console.log('Files in Zustand:', files);
  }, [files]);

  const handleCardView = (file) => {
    setEditable(file);
    form.setFieldsValue(file);
   
  }

  const updateChanges = (value) => {
  value.date = moment().format('YYYY-MM-DD hh:mm A');
   updateFile(editable.id,value);
   form.resetFields();
   setEditable(null);
  };

  return (
    <div className="App">
      <h1>Text Editor</h1>

      <div>
        <h2>Saved Files:</h2>
        {files.length === 0 ? (
          <p>No files saved yet.</p>
        ) : (
          <div>
            {files.map((file) => (
              <Card onClick={() => handleCardView(file)} key={file.id} title={file.fileName} style={{ marginBottom: '10px' }}>
                {/* <p>{file.content}</p> */}
                <p style={{ fontSize: '12px', color: 'gray' }}>{file.date}</p>
                <Button
                  type="primary"
                  danger
                  size="small"
                  onClick={(e) => {
                    e.stopPropagation();
                    deleteFile(file.id);
                  }}
                >
                  Delete
                </Button>
              </Card>
            ))}
          </div>
        )}
      </div>

      <Form
        form={form}
        layout="vertical"
        onFinish={editable ? updateChanges : onFinish}
      >
        <Form.Item
          name="fileName"
          label="File Name"
          rules={[
            {
              required: true,
              message: 'Please enter a file name',
            },
          ]}
        >
          <Input placeholder="File Name" />
        </Form.Item>

        <Form.Item
          name="content"
          label="Text Editor"
          rules={[
            {
              required: true,
              message: 'Please enter some text',
            },
          ]}
        >
          <Input.TextArea
            rows={4}
            placeholder="Enter text here"
          />
        </Form.Item>
          <Form.Item>
          <Button onClick={() => {
            form.resetFields();
            setEditable(null);
          }}
            type="primary"
          
            size="large"
            htmlType="submit"
          >
           Clear
          </Button>
        </Form.Item>

        <Form.Item>
          <Button
            type="primary"
            danger
            size="large"
            htmlType="submit"
          >
            {editable ? 'Update File' : 'Save File'}
          </Button>
        </Form.Item>
      </Form>
    </div>
  );
}

export default App;