import { Modal, Form, Input, Select, Button } from "antd";
import { useDispatch } from "react-redux";
import { createUser, fetchUsers } from "../redux/thunk/users";

const AddUserForm = ({ open, onClose }) => {
  const dispatch = useDispatch();
  const [form] = Form.useForm();

  const handleSubmit = async (values) => {
    await dispatch(createUser(values));
    form.resetFields();
    onClose();
    dispatch(fetchUsers());
  };

  return (
    <Modal
      title="Add User"
      open={open}
      onCancel={onClose}
      footer={null}
      destroyOnClose
    >
      <Form form={form} layout="vertical" onFinish={handleSubmit}>
        <Form.Item name="name" label="Name" required>
          <Input />
        </Form.Item>

        <Form.Item name="email" label="Email" required>
          <Input />
        </Form.Item>

        <Form.Item name="password" label="Password" required>
          <Input.Password />
        </Form.Item>

        <Form.Item name="role" label="Role" required>
          <Select>
            <Select.Option value="Admin">Admin</Select.Option>
            <Select.Option value="HR">HR</Select.Option>
            <Select.Option value="Supervisor">Supervisor</Select.Option>
            <Select.Option value="Manager">Manager</Select.Option>
          </Select>
        </Form.Item>

        <Button type="primary" htmlType="submit" block>
          Create User
        </Button>
      </Form>
    </Modal>
  );
};

export default AddUserForm;