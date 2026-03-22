class ProjectsController < ApplicationController
  before_action :require_zuken!
  before_action :set_project, only: %i[update destroy]

  def create
    project = Project.new(project_params)
    if project.save
      redirect_to zuken_dashboard_path, notice: "Project created."
    else
      redirect_to zuken_dashboard_path, inertia: { errors: project.errors.as_json }
    end
  end

  def update
    if @project.update(project_params)
      redirect_to zuken_dashboard_path, notice: "Project updated."
    else
      redirect_to zuken_dashboard_path, inertia: { errors: @project.errors.as_json }
    end
  end

  def destroy
    @project.destroy
    redirect_to zuken_dashboard_path, notice: "Project deleted."
  end

  private

  def set_project
    @project = Project.find(params[:id])
  end

  def project_params
    params.require(:project).permit(
      :name, :project_type, :status, :backend_host, :frontend_host,
      :monthly_cost, :started_at, :finished_at, :secrets_location,
      :github_url, :notes, tech_stack: []
    )
  end
end
