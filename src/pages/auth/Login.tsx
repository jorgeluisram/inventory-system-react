import {
  Card,
  Form,
  Input,
  Button,
  Typography,
  Checkbox,
  Row,
  Col,
} from 'antd';
import {
  MailOutlined,
  LockOutlined,
} from '@ant-design/icons';
import { useState } from 'react';

const { Title, Text, Link } = Typography;

const Login = () => {
  const [loading, setLoading] = useState(false);

  const onFinish = (values: {
    email: string;
    password: string;
    remember: boolean;
  }) => {
    setLoading(true);

    console.log(values);

    setTimeout(() => {
      setLoading(false);
    }, 1500);
  };

  return (
    <div style={styles.container}>
      {/* Fondo decorativo */}
      <div style={styles.blurTop}></div>
      <div style={styles.blurBottom}></div>

      <div style={styles.wrapper}>
        {/* Header */}
        <div style={styles.header}>
          <div style={styles.logo}>
            ✨
          </div>

          <Title level={3} style={{ marginBottom: 8 }}>
            Welcome back
          </Title>

          <Text type="secondary">
            Sign in to your account to continue
          </Text>
        </div>

        {/* Card */}
        <Card style={styles.card} variant="outlined">

          <Form
            layout="vertical"
            onFinish={onFinish}
            initialValues={{ remember: true }}
          >
            {/* Email */}
            <Form.Item
              label="Username or Email"
              name="email"
              rules={[
                { required: true, message: 'Please enter your email' },
                { type: 'email', message: 'Invalid email format' },
              ]}
            >
              <Input
                size="large"
                prefix={<MailOutlined />}
                placeholder="name@company.com"
              />
            </Form.Item>

            {/* Password */}
            <Form.Item
              label={
                <Row justify="space-between">
                  <Col>Password</Col>
                  <Col>
                    <Link href="#">Forgot password?</Link>
                  </Col>
                </Row>
              }
              name="password"
              rules={[
                { required: true, message: 'Please enter your password' },
              ]}
            >
              <Input.Password
                size="large"
                prefix={<LockOutlined />}
                placeholder="••••••••"
              />
            </Form.Item>

            {/* Remember */}
            <Form.Item name="remember" valuePropName="checked">
              <Checkbox>
                Stay signed in for 30 days
              </Checkbox>
            </Form.Item>

            {/* Button */}
            <Form.Item>
              <Button
                type="primary"
                htmlType="submit"
                size="large"
                block
                loading={loading}
              >
                Sign In
              </Button>
            </Form.Item>
          </Form>
        </Card>

        {/* Footer */}
        <Text style={{ marginTop: 24 }}>
          Don't have an account?{' '}
          <Link href="#">Sign up now</Link>
        </Text>
      </div>
    </div>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    minHeight: '100vh',
    backgroundColor: '#f6f7f8',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    padding: 16,
  },
  wrapper: {
    width: '100%',
    maxWidth: 520,
    textAlign: 'center',
    zIndex: 1,
  },
  header: {
    marginBottom: 32,
  },
  logo: {
    width: 48,
    height: 48,
    backgroundColor: '#1677ff',
    borderRadius: 12,
    margin: '0 auto 24px auto',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: 'white',
    fontSize: 24,
    boxShadow: '0 8px 20px rgba(22,119,255,0.3)',
  },
  card: {
    borderRadius: 12,
    boxShadow: '0 10px 30px rgba(0,0,0,0.08)',
    textAlign: 'left',
  },
  blurTop: {
    position: 'absolute',
    top: '-10%',
    left: '-10%',
    width: '40%',
    height: '40%',
    background: 'rgba(22,119,255,0.15)',
    borderRadius: '50%',
    filter: 'blur(120px)',
  },
  blurBottom: {
    position: 'absolute',
    bottom: '-10%',
    right: '-10%',
    width: '40%',
    height: '40%',
    background: 'rgba(22,119,255,0.15)',
    borderRadius: '50%',
    filter: 'blur(120px)',
  },
};

export default Login;
