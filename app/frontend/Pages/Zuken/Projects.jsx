import React, { useState } from 'react'
import { router } from '@inertiajs/react'
import ProjectRow from '../../components/projects/ProjectRow'
import ProjectDrawer from '../../components/projects/ProjectDrawer'
import ProjectFilters from '../../components/projects/ProjectFilters'
import DeleteModal from '../../components/DeleteModal'

function applyFilter(projects, filter) {
  if (filter === 'Ongoing')     return projects.filter(p => p.status === 'ongoing')
  if (filter === 'Completed')   return projects.filter(p => p.status === 'completed')
  if (filter === 'Inhouse')     return projects.filter(p => p.project_type === 'inhouse')
  if (filter === 'Consultancy') return projects.filter(p => p.project_type === 'consultancy')
  return projects
}

export default function Projects({ projects = [] }) {
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [editingProject, setEditingProject] = useState(null)
  const [deletingProject, setDeletingProject] = useState(null)
  const [filter, setFilter] = useState('All')

  const openNew     = () => { setEditingProject(null); setDrawerOpen(true) }
  const openEdit    = (p) => { setEditingProject(p);   setDrawerOpen(true) }
  const closeDrawer = () => { setDrawerOpen(false); setEditingProject(null) }

  const handleDelete = (setDeleting) => {
    setDeleting(true)
    router.delete(`/zuken/projects/${deletingProject.id}`, {
      onFinish: () => setDeleting(false),
      onSuccess: () => setDeletingProject(null),
    })
  }

  const filtered = applyFilter(projects, filter)

  return (
    <>
      <div style={{ marginBottom: 28, display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap' }}>
        <div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--color-text-muted)', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 8 }}>
            ⟁ Projects
          </div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 800, color: 'var(--color-text-primary)', letterSpacing: '-0.02em', margin: 0 }}>
            Projects
          </h1>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: 13, color: 'var(--color-text-muted)', marginTop: 6 }}>
            {projects.length} {projects.length === 1 ? 'project' : 'projects'} total
          </p>
        </div>
        <button
          onClick={openNew}
          style={{
            background: 'var(--color-acid)', color: '#000',
            border: 'none', borderRadius: 6, padding: '9px 18px',
            fontFamily: 'var(--font-display)', fontSize: 13, fontWeight: 700,
            cursor: 'pointer', flexShrink: 0, marginTop: 4,
          }}
        >
          + New project
        </button>
      </div>

      <ProjectFilters active={filter} onChange={setFilter} projects={projects} />

      {filtered.length === 0 ? (
        <div style={{
          background: 'var(--color-bg-card)',
          border: '1px solid var(--color-border)',
          borderRadius: 'var(--radius-lg)',
          padding: '64px 24px',
          display: 'flex', flexDirection: 'column',
          alignItems: 'center', gap: 16, textAlign: 'center',
        }}>
          <span style={{ fontSize: 40, opacity: 0.2, color: 'var(--color-text-muted)' }}>⟁</span>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 700, color: 'var(--color-text-primary)' }}>
            {filter === 'All' ? 'No projects yet' : `No ${filter.toLowerCase()} projects`}
          </div>
          <div style={{ fontFamily: 'var(--font-body)', fontSize: 13, color: 'var(--color-text-muted)', maxWidth: 280, lineHeight: 1.6 }}>
            {filter === 'All' ? 'Create your first project to get started.' : 'Try a different filter or create a new project.'}
          </div>
          {filter === 'All' && (
            <button
              onClick={openNew}
              style={{
                marginTop: 8,
                background: 'var(--color-acid)', color: '#000',
                border: 'none', borderRadius: 6, padding: '8px 18px',
                fontFamily: 'var(--font-display)', fontSize: 13, fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              + New project
            </button>
          )}
        </div>
      ) : (
        <div style={{ background: 'var(--color-bg-card)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', overflow: 'hidden' }}>
          {filtered.map((p, i) => (
            <ProjectRow
              key={p.id}
              project={p}
              onEdit={openEdit}
              onDelete={setDeletingProject}
              last={i === filtered.length - 1}
            />
          ))}
        </div>
      )}

      <ProjectDrawer open={drawerOpen} project={editingProject} onClose={closeDrawer} />

      {deletingProject && (
        <DeleteModal
          resourceName={deletingProject.name}
          onConfirm={handleDelete}
          onClose={() => setDeletingProject(null)}
        />
      )}
    </>
  )
}
