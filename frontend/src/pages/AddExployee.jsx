import { Modal, Form, Input, Button } from "antd";
import { useDispatch } from "react-redux";
import { createEmployee } from "../redux/thunk/employee";

const AddEmployeeModal = ({ open, onClose }) => {
  const dispatch = useDispatch();
  const [form] = Form.useForm();

  const handleSubmit = async (values) => {
    await dispatch(createEmployee(values));
    form.resetFields();
    onClose();
  };

  return (
    <Modal
      title="Add Employee"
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

        <Form.Item name="department" label="Department" required>
          <Input />
        </Form.Item>

        <Form.Item name="designation" label="Designation" required>
          <Input />
        </Form.Item>

        <Button type="primary" htmlType="submit" block>
          Create Employee
        </Button>
      </Form>
    </Modal>
  );
};

export default AddEmployeeModal;