
import { Modal, Form, Input, Button } from "antd";
import { useDispatch } from "react-redux";
import { createProject } from "../redux/thunk/project";

const AddProject = ({ open, onClose }) => {
  const dispatch = useDispatch();
  const [form] = Form.useForm();
  

  const handleSubmit = async (values) => {
    await dispatch(createProject(values));
    form.resetFields();
    onClose();
  };

  return (
    <Modal
      title="Add Project"
      open={open}
      onCancel={onClose}
      footer={null}
      destroyOnClose
    >
      <Form form={form} layout="vertical" onFinish={handleSubmit}>
        <Form.Item name="name" label="Name" required>
          <Input />
        </Form.Item>

        <Form.Item name="description" label="description" required>
          <Input />
        </Form.Item>

        <Form.Item name="status" label="status" required>
          <Input />
        </Form.Item>

        <Button type="primary" htmlType="submit" block>
          Create Project
        </Button>
      </Form>
    </Modal>
  );
};

export default AddProject;