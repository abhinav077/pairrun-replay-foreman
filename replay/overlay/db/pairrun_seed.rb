# Hosts to show in pairrun's runs: 40, in five host groups. The same every time.
User.as_anonymous_admin do
  organization = Organization.first
  location = Location.first
  owner = User.unscoped.find_by!(login: "admin")
  groups = 5.times.map { |i| Hostgroup.create!(name: "pairrun-group-#{i + 1}", organizations: [organization], locations: [location]) }
  40.times do |i|
    Host::Managed.create!(
      name: format("host%02d.pairrun.test", i + 1), managed: false, organization: organization, location: location,
      hostgroup: groups[i % 5], owner: owner, comment: "Made for pairrun"
    )
  end
end
