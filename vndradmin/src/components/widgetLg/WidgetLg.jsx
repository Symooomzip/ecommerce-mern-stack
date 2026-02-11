import "./widgetLg.css";

export default function WidgetLg() {
  const Button = ({ type }) => {
    return <button className={"widgetLgButton " + type}>{type}</button>;
  };

  return (
    <div className="widgetLg">
      <h3 className="widgetLgTitle">Latest Transactions</h3>
      <table className="widgetLgTable">
        <tr className="widgetLgTr">
          <th className="widgetLgTh">Customer</th>
          <th className="widgetLgTh">Date</th>
          <th className="widgetLgTh">Amount</th>
          <th className="widgetLgTh">Status</th>
        </tr>
        <tr className="widgetLgTr">
          <td className="widgetLgUser">
            <img
              src="https://i.pinimg.com/originals/1a/a0/fd/1aa0fd7d06763496fc3f3037fe42689c.jpg"
              alt="mourrane"
              className="widgetLgImg"
            />
            <span className="widgetLgName">Jon Snow</span>
          </td>
          <td className="widgetLgDate">2 December 2023</td>
          <td className="widgetLgAmount">$123.00</td>
          <td className="widgetLgStatus">
            <Button type="Approved" />
          </td>
        </tr>
        <tr className="widgetLgTr">
          <td className="widgetLgUser">
            <img
              src="https://i.pinimg.com/originals/1a/a0/fd/1aa0fd7d06763496fc3f3037fe42689c.jpg"
              alt="mourrane"
              className="widgetLgImg"
            />
            <span className="widgetLgName">Jon Snow</span>
          </td>
          <td className="widgetLgDate">2 December 2023</td>
          <td className="widgetLgAmount">$123.00</td>
          <td className="widgetLgStatus">
            <Button type="Declined" />
          </td>
        </tr>
        <tr className="widgetLgTr">
          <td className="widgetLgUser">
            <img
              src="https://i.pinimg.com/originals/1a/a0/fd/1aa0fd7d06763496fc3f3037fe42689c.jpg"
              alt="mourrane"
              className="widgetLgImg"
            />
            <span className="widgetLgName">Jon Snow</span>
          </td>
          <td className="widgetLgDate">2 December 2023</td>
          <td className="widgetLgAmount">$123.00</td>
          <td className="widgetLgStatus">
            <Button type="Pending" />
          </td>
        </tr>
        <tr className="widgetLgTr">
          <td className="widgetLgUser">
            <img
              src="https://i.pinimg.com/originals/1a/a0/fd/1aa0fd7d06763496fc3f3037fe42689c.jpg"
              alt="mourrane"
              className="widgetLgImg"
            />
            <span className="widgetLgName">Jon Snow</span>
          </td>
          <td className="widgetLgDate">2 December 2023</td>
          <td className="widgetLgAmount">$123.00</td>
          <td className="widgetLgStatus">
            <Button type="Approved" />
          </td>
        </tr>
      </table>
    </div>
  );
}
