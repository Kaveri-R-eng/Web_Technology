
import React from "react";
import "./App.css";

class App extends React.Component {
  constructor() {
    super();
    this.state = {
      issues: [],
      issue: "",
      status: "Open"
    };
  }

  componentDidMount() {
    setTimeout(() => {
      this.setState({
        issues: [
          { id: 1, issue: "Login Problem", status: "Open" },
          { id: 2, issue: "Page Not Loading", status: "Closed" }
        ]
      });
    }, 1000);
  }

  addIssue(e) {
    e.preventDefault();

    if (this.state.issue.trim() === "") {
      alert("Enter an issue");
      return;
    }

    const newIssue = {
      id: this.state.issues.length + 1,
      issue: this.state.issue,
      status: this.state.status
    };

    this.setState({
      issues: [...this.state.issues, newIssue],
      issue: ""
    });
  }

  render() {
    return (
      <div>
        <h1>Issue Tracker</h1>

        <h2>Issue Details</h2>

        <table border="1">
          <tbody>
            <tr>
              <th>ID</th>
              <th>Issue</th>
              <th>Status</th>
            </tr>

            {this.state.issues.map((issue) => (
              <tr key={issue.id}>
                <td>{issue.id}</td>
                <td>{issue.issue}</td>
                <td>{issue.status}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <h2>Add Issue</h2>

        <form onSubmit={(e) => this.addIssue(e)}>
          Issue:
          <input
            type="text"
            value={this.state.issue}
            onChange={(e) =>
              this.setState({ issue: e.target.value })
            }
          />

          <br /><br />

          Status:
          <select
            value={this.state.status}
            onChange={(e) =>
              this.setState({ status: e.target.value })
            }
          >
            <option>Open</option>
            <option>Closed</option>
          </select>

          <br /><br />

          <button type="submit">Add Issue</button>
        </form>
      </div>
    );
  }
}

export default App;
