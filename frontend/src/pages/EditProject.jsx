import { useState, useEffect } from "react";
import { Modal, Form, Input, Select, Button, message } from "antd";
import { useDispatch } from "react-redux";
import {  editProject } from "../redux/thunk/employee";
import { fetchProjects } from "../redux/thunk/project";

const { Option } = Select;

export const EditProject = ({ project, open, onClose }) => {
  const [form] = Form.useForm();
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (project) {
      form.setFieldsValue({
        status: project.status,
      });
    }
  }, [project, form]);

  const handleSubmit = async (values) => {
  setLoading(true);
  try {
    const res = await dispatch(
      editProject({ id: project.id, data: { status: values.status } })
    );
    if (res?.payload) {
      message.success("Project Status updated successfully");
       dispatch(fetchProjects()); 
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
      title="Edit Project"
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
          status: project?.status
        }}
      >
        <Form.Item
          label="Status"
          name="status"
          rules={[{ required: true, message: "Please enter Status" }]}
        >
          <Input placeholder="Enter Status" />
        </Form.Item>

        <Form.Item>
          <Button
            type="primary"
            htmlType="submit"
            loading={loading}
            block
          >
            Update Project Status
          </Button>
        </Form.Item>
      </Form>
    </Modal>
  );
};