class TeamController < ApplicationController
  before_action :require_zuken!

  def index
    members = User.order(:name).map do |u|
      { id: u.id, name: u.name, email: u.email, avatar: u.avatar_url, joined_at: u.first_login_at }
    end

    render inertia: "Zuken/Team", props: {
      user: { id: current_user.id, email: current_user.email, name: current_user.name, avatar: current_user.avatar_url },
      members: members
    }
  end
end
