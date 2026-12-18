
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5FAFF',
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 24,
  },
  logoContainer: {
    alignItems: 'center',
    marginTop: 30,
    marginBottom: 45,
  },
  logo: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#0877C9',
    letterSpacing: 2,
  },
  tagline: {
    fontSize: 14,
    color: '#64748B',
    marginTop: 8,
  },
  headingContainer: {
    marginBottom: 25,
  },
  title: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#12304A',
  },
  subtitle: {
    fontSize: 14,
    color: '#64748B',
    marginTop: 8,
  },
  roleContainer: {
    flexDirection: 'row',
    gap: 15,
    marginBottom: 25,
  },
  roleButton: {
    flex: 1,
    padding: 18,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 12,
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
  selectedRole: {
    borderColor: '#0877C9',
    backgroundColor: '#E5F3FF',
    borderWidth: 2,
  },
  roleIcon: {
    fontSize: 25,
    marginBottom: 8,
  },
  roleText: {
    fontSize: 15,
    color: '#64748B',
    fontWeight: '500',
  },
  selectedRoleText: {
    color: '#0877C9',
    fontWeight: 'bold',
  },
  inputContainer: {
    marginBottom: 18,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#12304A',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 10,
    padding: 15,
    fontSize: 15,
  },
  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 10,
  },
  passwordInput: {
    flex: 1,
    padding: 15,
    fontSize: 15,
  },
  eyeButton: {
    paddingHorizontal: 15,
  },
  eyeText: {
    fontSize: 20,
  },
  loginButton: {
    backgroundColor: '#0877C9',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 12,
  },
  disabledButton: {
    opacity: 0.6,
  },
  loginButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  registerContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 25,
  },
  registerText: {
    color: '#64748B',
    fontSize: 14,
  },
  registerLink: {
    color: '#0877C9',
    fontWeight: 'bold',
    fontSize: 14,
  },
});
