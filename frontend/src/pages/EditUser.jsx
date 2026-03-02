import { useState, useEffect } from "react";
import { Modal, Form, Input, Select, Button, message } from "antd";
import { useDispatch } from "react-redux";
import { editUser } from "../redux/thunk/users";
import { fetchUsers } from "../redux/thunk/users";

const { Option } = Select;

export const EditUser = ({ user, open, onClose }) => {
  const [form] = Form.useForm();
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      form.setFieldsValue({
        name: user.name,
        role: user.role,
      });
    }
  }, [user, form]);

  const handleSubmit = async (values) => {
  setLoading(true);
  try {
    const res = await dispatch(
      editUser({ id: user.id, data: { name: values.name, role: values.role } })
    );
    if (res?.payload) {
      message.success("User updated successfully");
      dispatch(fetchUsers());
      onClose();
    } else {
      message.error(res?.error || "Failed to update user");
    }
  } catch {
    message.error("Something went wrong");
  } finally {
    setLoading(false);
  }
};

  return (
    <Modal
      title="Edit User"
      open={open}
      onCancel={onClose}
      footer={null}
      destroyOnHidden 
    >
      <Form
        form={form}
        layout="vertical"
        onFinish={handleSubmit}
        initialValues={{
          name: user?.name,
          email: user?.email,
          role: user?.role,
        }}
      >
        <Form.Item
          label="Name"
          name="name"
          rules={[{ required: true, message: "Please enter name" }]}
        >
          <Input placeholder="Enter name" />
        </Form.Item>


        <Form.Item
          label="Role"
          name="role"
          rules={[{ required: true, message: "Please select role" }]}
        >
          <Select placeholder="Select role">
            <Option value="Admin">Admin</Option>
            <Option value="HR">HR</Option>
            <Option value="Supervisor">Supervisor</Option>
            <Option value="Manager">Manager</Option>
          </Select>
        </Form.Item>

        <Form.Item>
          <Button
            type="primary"
            htmlType="submit"
            loading={loading}
            block
          >
            Update User
          </Button>
        </Form.Item>
      </Form>
    </Modal>
  );
};