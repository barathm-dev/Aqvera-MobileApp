import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5FAFF',
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  backButton: {
    marginBottom: 24,
  },
  backText: {
    color: '#0877C9',
    fontSize: 15,
    fontWeight: '600',
  },
  heading: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#12304A',
  },
  subtitle: {
    color: '#64748B',
    fontSize: 14,
    marginTop: 7,
    marginBottom: 22,
  },
  form: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#243B53',
    marginBottom: 8,
    marginTop: 15,
  },
  input: {
    borderWidth: 1,
    borderColor: '#DCE6EF',
    borderRadius: 9,
    paddingHorizontal: 13,
    paddingVertical: 12,
    fontSize: 14,
    color: '#243B53',
    backgroundColor: '#FFFFFF',
  },
  multiline: {
    minHeight: 85,
    textAlignVertical: 'top',
  },
  serviceOptions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  serviceOption: {
    borderWidth: 1,
    borderColor: '#DCE6EF',
    borderRadius: 8,
    paddingHorizontal: 11,
    paddingVertical: 10,
  },
  selectedOption: {
    backgroundColor: '#0877C9',
    borderColor: '#0877C9',
  },
  optionText: {
    color: '#475569',
    fontSize: 12,
    fontWeight: '500',
  },
  selectedOptionText: {
    color: '#FFFFFF',
  },
  submitButton: {
    backgroundColor: '#0877C9',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 25,
  },
  disabledButton: {
    opacity: 0.6,
  },
  submitText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
  },
});
