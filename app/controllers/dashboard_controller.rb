class DashboardController < ApplicationController
  before_action :require_zuken!

  def index
    u = current_user
    members = User.order(:name).map do |m|
      { id: m.id, name: m.name, email: m.email, avatar: m.avatar_url, joined_at: m.first_login_at }
    end

    render inertia: "Zuken/Dashboard", props: {
      user: { id: u.id, email: u.email, name: u.name, avatar: u.avatar_url },
      members: members
    }
  end
end
