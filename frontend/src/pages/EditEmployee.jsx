import { useState, useEffect } from "react";
import { Modal, Form, Input, Select, Button, message } from "antd";
import { useDispatch } from "react-redux";
import { editEmp } from "../redux/thunk/employee";
import { fetchEmployees } from "../redux/thunk/employee";



const { Option } = Select;

export const EditEmployee = ({ emp, open, onClose }) => {
  const [form] = Form.useForm();
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (emp) {
      form.setFieldsValue({
        department: emp.department,
        designation: emp.designation,
      });
    }
  }, [emp, form]);

  const handleSubmit = async (values) => {
  setLoading(true);
  try {
    const res = await dispatch(
      editEmp({ id: emp.id, data: { department: values.department, designation: values.designation } })
    );
    if (res?.payload) {
      message.success("emp updated successfully");
       dispatch(fetchEmployees()); 
      onClose();
    } else {
      message.error(res?.error || "Failed to update emp");
    }
  } catch {
    message.error("Something went wrong");
  } finally {
    setLoading(false);
  }
};

  return (
    <Modal
      title="Edit emp"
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
          department: emp?.department,
          designation: emp?.designation
        }}
      >
        <Form.Item
          label="Department"
          name="department"
          rules={[{ required: true, message: "Please enter department" }]}
        >
          <Input placeholder="Enter department" />
        </Form.Item>

           <Form.Item
          label="Designation"
          name="designation"
          rules={[{ required: true, message: "Please enter designation" }]}
        >
          <Input placeholder="Enter designation" />
        </Form.Item>


        <Form.Item>
          <Button
            type="primary"
            htmlType="submit"
            loading={loading}
            block
          >
            Update Employee
          </Button>
        </Form.Item>
      </Form>
    </Modal>
  );
};