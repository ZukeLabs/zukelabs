class DashboardController < ApplicationController
  before_action :require_zuken!

  def index
    render inertia: "Zuken/Dashboard", props: {
      user: current_user
    }
  end
end
