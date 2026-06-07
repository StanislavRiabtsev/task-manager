// ============================================================
//  TaskForm – formularz tworzenia i edycji zadania
// ============================================================

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CreateTaskPayload, Task, TaskStatus } from '../../types';

interface TaskFormProps {
  initialData?: Task;
  onSubmit: (payload: CreateTaskPayload) => Promise<void>;
  submitLabel?: string;
}

interface FormState {
  title: string;
  description: string;
  status: string;
}

interface FormErrors {
  title?: string;
  description?: string;
}

const TaskForm: React.FC<TaskFormProps> = ({
  initialData,
  onSubmit,
  submitLabel = 'Zapisz zadanie',
}) => {
  const navigate = useNavigate();

  const [form, setForm] = useState<FormState>({
    title:       initialData?.title       || '',
    description: initialData?.description || '',
    status:      String(initialData?.status ?? '0'),
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  // ── Zmiana pola ──
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  // ── Walidacja ──
  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    if (!form.title.trim()) {
      newErrors.title = 'Tytuł jest wymagany.';
    } else if (form.title.trim().length < 3) {
      newErrors.title = 'Tytuł musi mieć co najmniej 3 znaki.';
    } else if (form.title.trim().length > 255) {
      newErrors.title = 'Tytuł nie może przekraczać 255 znaków.';
    }
    if (form.description.length > 2000) {
      newErrors.description = 'Opis nie może przekraczać 2000 znaków.';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // ── Submit ──
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    setServerError(null);

    try {
      await onSubmit({
        title:       form.title.trim(),
        description: form.description.trim() || undefined,
        status:      Number(form.status) as TaskStatus,
      });
    } catch (err) {
      setServerError(err instanceof Error ? err.message : 'Błąd serwera.');
    } finally {
      setSubmitting(false);
    }
  };

  const charCount = form.description.length;

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

        {/* Server error */}
        {serverError && (
          <div className="alert alert-error">
            <span>⚠</span> {serverError}
          </div>
        )}

        {/* Tytuł */}
        <div className="form-group">
          <label className="form-label" htmlFor="title">Tytuł *</label>
          <input
            id="title"
            name="title"
            type="text"
            className={`form-input${errors.title ? ' error' : ''}`}
            placeholder="Krótki, opisowy tytuł zadania…"
            value={form.title}
            onChange={handleChange}
            maxLength={255}
            autoFocus
          />
          {errors.title && <span className="form-error">⚠ {errors.title}</span>}
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textAlign: 'right' }}>
            {form.title.length} / 255
          </span>
        </div>

        {/* Opis */}
        <div className="form-group">
          <label className="form-label" htmlFor="description">
            Opis <span style={{ color: 'var(--text-muted)', fontWeight: 400, textTransform: 'none', letterSpacing: 0 }}>(opcjonalny)</span>
          </label>
          <textarea
            id="description"
            name="description"
            className={`form-textarea${errors.description ? ' error' : ''}`}
            placeholder="Dodatkowe szczegóły, kontekst lub notatki…"
            value={form.description}
            onChange={handleChange}
            maxLength={2000}
            rows={5}
          />
          {errors.description && <span className="form-error">⚠ {errors.description}</span>}
          <span style={{
            fontSize: '0.75rem',
            color: charCount > 1800 ? 'var(--warning)' : 'var(--text-muted)',
            textAlign: 'right',
          }}>
            {charCount} / 2000
          </span>
        </div>

        {/* Status */}
        <div className="form-group">
          <label className="form-label" htmlFor="status">Status</label>
          <select
            id="status"
            name="status"
            className="form-select"
            value={form.status}
            onChange={handleChange}
          >
            <option value="0">🔵  Aktywne</option>
            <option value="1">✅  Ukończone</option>
          </select>
        </div>

        <hr className="divider" />

        {/* Przyciski */}
        <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end', flexWrap: 'wrap' }}>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => navigate(-1)}
            disabled={submitting}
          >
            Anuluj
          </button>
          <button
            type="submit"
            className="btn btn-primary"
            disabled={submitting}
          >
            {submitting ? (
              <>
                <span className="spinner" style={{ width: '14px', height: '14px', borderWidth: '2px' }} />
                Zapisywanie…
              </>
            ) : submitLabel}
          </button>
        </div>
      </div>
    </form>
  );
};

export default TaskForm;
