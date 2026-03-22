class DashboardController < ApplicationController
  before_action :require_zuken!

  def index
    u = current_user
    members = User.order(:name).map do |m|
      { id: m.id, name: m.name, email: m.email, avatar: m.avatar_url, joined_at: m.first_login_at }
    end
    projects = Project.order(created_at: :desc).map do |p|
      {
        id: p.id, name: p.name, project_type: p.project_type, status: p.status,
        backend_host: p.backend_host, frontend_host: p.frontend_host,
        tech_stack: p.tech_stack, monthly_cost: p.monthly_cost,
        started_at: p.started_at, finished_at: p.finished_at,
        secrets_location: p.secrets_location, github_url: p.github_url,
        notes: p.notes
      }
    end

    render inertia: "Zuken/Dashboard", props: {
      user: { id: u.id, email: u.email, name: u.name, avatar: u.avatar_url },
      members: members,
      projects: projects
    }
  end
end
