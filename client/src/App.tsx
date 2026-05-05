import "./App.css";
import { useQuery } from "@apollo/client/react";
import { gql } from "@apollo/client";

export interface GithubUserProfileDto {
  getGithubUser: {
    profileUri: string;
    followers: number;
    username: string;
    createdAt: string;
    __typename: string;
  };
}
const query = gql`
  query getUser {
    getGithubUser {
      createdAt
      followers
      profileUri
      username
    }
  }
`;

function App() {
  const { data, loading } = useQuery(query);
  const profile = (data as GithubUserProfileDto | undefined)?.getGithubUser;
  const createdAt = profile?.createdAt
    ? new Date(profile.createdAt).toLocaleDateString("en-US", {
        month: "short",
        day: "2-digit",
        year: "numeric",
      })
    : "Unknown";

  return (
    <div className="page">
      <header className="topbar">
        <div className="brand">
          <span className="brand-mark" />
          <span className="brand-text">Threaded</span>
        </div>
        <div className="top-actions">
          <button className="ghost">Pinned</button>
          <button className="ghost">View on GitHub</button>
        </div>
      </header>

      <main className="content">
        <section className="card">
          <div className="card-header">
            <div className={`avatar ${loading ? "skeleton" : ""}`}>
              {profile?.profileUri ? (
                <img
                  src={profile.profileUri}
                  alt={
                    profile.username ? `${profile.username} avatar` : "Avatar"
                  }
                />
              ) : (
                <span>{profile?.username?.[0]?.toUpperCase() || "G"}</span>
              )}
            </div>
            <div className="identity">
              <p className={`handle ${loading ? "skeleton" : ""}`}>
                @{profile?.username || "loading"}
              </p>
              <p className={`meta ${loading ? "skeleton" : ""}`}>
                Joined {createdAt}
              </p>
            </div>
            <button className="cta">Follow</button>
          </div>

          <div className="card-body">
            <h1 className={loading ? "skeleton" : ""}>
              {profile?.username || "Loading profile"}
            </h1>
            <p className={`bio ${loading ? "skeleton" : ""}`}>
              Shipping thoughtful repos, calm docs, and tiny experiments.
            </p>

            <div className="stats">
              <div className={`stat ${loading ? "skeleton" : ""}`}>
                <span className="stat-value">{profile?.followers ?? "--"}</span>
                <span className="stat-label">Followers</span>
              </div>
              <div className={`stat ${loading ? "skeleton" : ""}`}>
                <span className="stat-value">48</span>
                <span className="stat-label">Threads</span>
              </div>
              <div className={`stat ${loading ? "skeleton" : ""}`}>
                <span className="stat-value">12</span>
                <span className="stat-label">Highlights</span>
              </div>
            </div>

            <div className="chips">
              <span className="chip">TypeScript</span>
              <span className="chip">GraphQL</span>
              <span className="chip">Design Systems</span>
            </div>
          </div>

          <div className="card-footer">
            <div className="url">
              <span className="dot" />
              <span>{profile?.profileUri || "github.com"}</span>
            </div>
            <div className="actions">
              <button className="secondary">Message</button>
              <button className="secondary">Share</button>
            </div>
          </div>
        </section>

        <aside className="side-panel">
          <div className="panel">
            <h2>Active threads</h2>
            <div className="thread">
              <div className="thread-title">Apollo cache updates</div>
              <div className="thread-meta">2h ago · 9 replies</div>
            </div>
            <div className="thread">
              <div className="thread-title">UI polish for profile card</div>
              <div className="thread-meta">1d ago · 23 replies</div>
            </div>
            <div className="thread">
              <div className="thread-title">GraphQL schemas & DTOs</div>
              <div className="thread-meta">3d ago · 12 replies</div>
            </div>
          </div>
          <div className="panel highlight">
            <h2>Next drop</h2>
            <p>New repo tour and component packs landing this week.</p>
            <button className="cta">Notify me</button>
          </div>
        </aside>
      </main>
    </div>
  );
}

export default App;
